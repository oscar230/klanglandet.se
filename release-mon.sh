#!/bin/bash

# Define the path to the JSON file
json_file="./public/festival.json"

# Check if the file exists
if [ ! -f "$json_file" ]; then
    echo "File not found: $json_file"
    exit 1
fi

# Read the JSON data from the file
json_data=$(cat "$json_file")

# Parse the JSON data using jq
parsed_data=$(echo "$json_data" | jq '.')

# Check if the jq command was successful
if [ $? -ne 0 ]; then
    echo "Failed to parse JSON data"
    exit 1
fi

# Output the parsed data
echo "$parsed_data"