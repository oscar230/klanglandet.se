#!/bin/bash

# Define the path to the JSON file
json_file="./public/festival.json"

# Check if the file exists
if [ ! -f "$json_file" ]; then
    echo "File not found: $json_file"
    exit 1
fi

# Get the current date in YYYY-MM-DD format
current_date=$(date +%Y-%m-%d)

# Read and filter the JSON data using jq
filtered_data=$(jq --arg current_date "$current_date" '
    {
        released: {
            artists: .artists | map(select(.releaseDate <= $current_date)),
            workshops: .workshops | map(select(.releaseDate <= $current_date))
        },
        unreleased: {
            artists: .artists | map(select(.releaseDate > $current_date)),
            workshops: .workshops | map(select(.releaseDate > $current_date))
        }
    }
' "$json_file")

# Check if the jq command was successful
if [ $? -ne 0 ]; then
    echo "Failed to parse JSON data"
    exit 1
fi

# Check for releases today
today_released_artists_count=$(echo "$filtered_data" | jq --arg current_date "$current_date" '.artists | map(select(.releaseDate == $current_date)) | length' "$json_file")
today_released_workshops_count=$(echo "$filtered_data" | jq --arg current_date "$current_date" '.workshops | map(select(.releaseDate == $current_date)) | length' "$json_file")

if [ "$today_released_artists_count" -eq 0 ] && [ "$today_released_workshops_count" -eq 0 ]; then
    echo "📅 No artists or workshops released today ($current_date) — not sending to Discord."
    exit 0
fi

# Format the filtered data
formatted_data=$(jq -n --argjson data "$filtered_data" '
    {
        username: "Klanglandet",
        avatar_url: "https://klanglandet.se/images/logo-round.png",
        embeds: [
            {
                title: "Släppta artister",
                color: 5763719,
                fields: (
                    ($data.released.artists | map({name: "✅ Artist: \(.name)", value: "Release Date: \(.releaseDate)", inline: true}))
                )
            },
            {
                title: "Släppta workshops",
                color: 5763719,
                fields: (
                    ($data.released.workshops | map({name: "✅ Workshop: \(.name)", value: "Release Date: \(.releaseDate)", inline: true}))
                )
            },
            {
                title: "Ej ännu släppta artister",
                color: 15548997,
                fields: (
                    ($data.unreleased.artists | map({name: "⛔ Artist: \(.name)", value: "Release Date: \(.releaseDate)", inline: true}))
                )
            },
            {
                title: "Ej ännu släppta workshops",
                color: 15548997,
                fields: (
                    ($data.unreleased.workshops | map({name: "⛔ Workshop: \(.name)", value: "Release Date: \(.releaseDate)", inline: true}))
                )
            }
        ]
    }
')

# Check if the jq command was successful
if [ -z "$formatted_data" ]; then
    echo "❌ JSON formatting failed"
    exit 1
fi

# Prepare message
echo "$formatted_data" > /tmp/payload.json

# Output the formatted data for debugging
echo " Sending the following data to Discord:"
echo "----------------------------------------"
echo $formatted_data
echo "----------------------------------------"

DISCORD_WEBHOOK_URL="https://discord.com/api/webhooks/${DISCORD_WEBHOOK_ID}/${DISCORD_WEBHOOK_TOKEN}"

# Send the formatted data to Discord
RESPONSE=$(curl -s -o /tmp/response.log -w "%{http_code}" -X POST -H "Content-Type: application/json" -d "${formatted_data}" $DISCORD_WEBHOOK_URL)

# Check the response code
if [ "$RESPONSE" -eq 200 ]; then
    echo "✅ Sent release information to Discord"
else
    echo "❌ Failed to send release information to Discord (HTTP $RESPONSE)"
    echo "🔍 Response from Discord:"
    echo /tmp/response.log
    exit 1
fi