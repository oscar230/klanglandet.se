curl -s "https://example.com/festival.json" | jq --arg now "$(date -u +"%Y-%m-%dT%H:%M:%SZ")" '{
    color: 0x0099ff,
    title: "Klanglandet Festival 2025 Lineup",
    url: "https://klanglandet.se",
    author: {
        name: "Klanglandet Festival",
        icon_url: "https://i.imgur.com/AfFp7pu.png",
        url: "https://klanglandet.se"
    },
    description: "Upcoming artists and workshops for Klanglandet Festival 2025.",
    thumbnail: {
        url: "https://i.imgur.com/AfFp7pu.png"
    },
    fields: (
        [
            {
                name: "🎵 Released Artists",
                value: (
                    [ .artists[] | select(.releaseDate <= $now) | .name ] | 
                    join(", ")
                ),
                inline: false
            },
            {
                name: "🎭 Released Workshops",
                value: (
                    [ .workshops[] | select(.releaseDate <= $now) | .name ] | 
                    join(", ")
                ),
                inline: false
            },
            {
                name: "⏳ Upcoming Artists",
                value: (
                    [ .artists[] | select(.releaseDate > $now) | .name ] | 
                    join(", ")
                ),
                inline: false
            },
            {
                name: "⏳ Upcoming Workshops",
                value: (
                    [ .workshops[] | select(.releaseDate > $now) | .name ] | 
                    join(", ")
                ),
                inline: false
            }
        ] | map(select(.value != ""))
    ),
    image: {
        url: "https://i.imgur.com/AfFp7pu.png"
    },
    timestamp: $now,
    footer: {
        text: "Klanglandet Festival 2025",
        icon_url: "https://i.imgur.com/AfFp7pu.png"
    }
}' > release-mon-discord-embed.json
