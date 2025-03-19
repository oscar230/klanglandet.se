#!/bin/bash

# Define the path to the JSON file
json_file="./public/festival.json"

# Check if the file exists
if [ ! -f "$json_file" ]; then
    echo "File not found: $json_file"
    exit 1
fi

# Get the current date in YYYY-MM-DD format
current_date="2025-05-01" #$(date +%Y-%m-%d)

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

# Format the filtered data
formatted_data=$(jq -n --argjson data "$filtered_data" '
    {
        username: "Webhook",
        avatar_url: "",
        content: "Text message. Up to 2000 characters.",
        embeds: [
            {
                author: {
                    name: "Klanglandet",
                    icon_url: "https://klanglandet.se/images/logo-round.png",
                    url: "https://klanglandet.se"
                },
                title: "Släppta artister och workshops",
                url: null,
                description: "List of artists and workshops released up to the current date.",
                color: 15258703,
                fields: (
                    ($data.released.artists | map({name: "✅ Artist: \(.name)", value: "Release Date: \(.releaseDate)"})) +
                    ($data.released.workshops | map({name: "✅ Workshop: \(.name)", value: "Release Date: \(.releaseDate)"})) +
                    ($data.unreleased.artists | map({name: "⛔ Artist: \(.name)", value: "Release Date: \(.releaseDate)"})) +
                    ($data.unreleased.workshops | map({name: "⛔ Workshop: \(.name)", value: "Release Date: \(.releaseDate)"}))
                )
            }
        ]
    }
')

# Output the formatted data
echo "$formatted_data"

# Send the formatted data to the Discord webhook
curl -X POST -H "Content-Type: application/json" -d "$formatted_data" "https://discord.com/api/webhooks/1329427901090762823/8JX6qFIJHdadQn2QdQkqUebQybi0BCWcuD4G4DBQKMUjbgClqCncs_UuQEdFYgETftdx" && echo "Sent release information to Discord" || echo "Failed to send release information to Discord"