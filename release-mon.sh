#!/bin/bash

# Define the path to the JSON file
json_file="./public/festival.json"

# Check if the file exists
if [ ! -f "$json_file" ]; then
    echo "File not found: $json_file"
    exit 1
fi

# Get the current date in YYYY-MM-DD format
current_date="2025-12-01" #$(date +%Y-%m-%d)

# Read and filter the JSON data using jq
filtered_data=$(jq --arg current_date "$current_date" '
    {
        artists: .artists | map(select(.releaseDate <= $current_date)),
        workshops: .workshops | map(select(.releaseDate <= $current_date))
    }
' "$json_file")

# Check if the jq command was successful
if [ $? -ne 0 ]; then
    echo "Failed to parse JSON data"
    exit 1
fi

# Output the filtered data
echo "$filtered_data"