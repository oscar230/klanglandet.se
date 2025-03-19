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

# Check if there are any released artists or workshops
released_artists_count=$(echo "$filtered_data" | jq '.released.artists | length')
released_workshops_count=$(echo "$filtered_data" | jq '.released.workshops | length')

if [ "$released_artists_count" -eq 0 ] && [ "$released_workshops_count" -eq 0 ]; then
    echo "⚠️ No artists or workshops released today"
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

# Output the formatted data
echo "$formatted_data"

# Send the formatted data to the Discord webhook
curl -X POST -H "Content-Type: application/json" -d "$formatted_data" "https://discord.com/api/webhooks/1329427901090762823/8JX6qFIJHdadQn2QdQkqUebQybi0BCWcuD4G4DBQKMUjbgClqCncs_UuQEdFYgETftdx" && echo "Sent release information to Discord" || echo "Failed to send release information to Discord"