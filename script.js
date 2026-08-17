// Character information

const characters = {

    ibarra: {
        name: "Crisostomo Ibarra",

        role:
            "Ibarra represents educated Filipinos who sought peaceful reform during Spanish colonial rule. He believes that education can help improve Philippine society.",

        modern:
            "He can be compared to modern Filipinos who use education and knowledge to advocate for social improvement and positive change."
    },

    maria: {
        name: "Maria Clara",

        role:
            "Maria Clara represents women who were expected to follow strict social and cultural expectations during the colonial period.",

        modern:
            "She can be connected to modern Filipino women who continue to challenge traditional expectations and fight for greater independence and equality."
    },

    elias: {
        name: "Elias",

        role:
            "Elias represents Filipinos who experienced injustice and oppression. Unlike Ibarra, he becomes more willing to consider drastic change.",

        modern:
            "He can be compared to people who actively speak against injustice and advocate for marginalized communities."
    },

    damaso: {
        name: "Padre Damaso",

        role:
            "Padre Damaso represents the abuse of power and authority by members of the colonial religious establishment.",

        modern:
            "He can symbolize individuals in positions of authority who abuse their power or use their influence for personal interests."
    },

    sisa: {
        name: "Sisa",

        role:
            "Sisa represents the suffering of ordinary Filipinos, particularly those affected by poverty, injustice, and abuse of authority.",

        modern:
            "She can represent vulnerable Filipino families who experience poverty, discrimination, and social injustice."
    },

    tiago: {
        name: "Kapitan Tiago",

        role:
            "Kapitan Tiago represents wealthy Filipinos who attempted to maintain their social position by cooperating with colonial authorities.",

        modern:
            "He can be compared to individuals who prioritize social status, wealth, or political connections over social responsibility."
    }

};


// Show character information

function showCharacter(character) {

    const data = characters[character];

    document.getElementById("characterName").textContent =
        data.name;

    document.getElementById("characterRole").textContent =
        data.role;

    document.getElementById("characterModern").textContent =
        data.modern;

    document.getElementById("characterModal").style.display =
        "block";
}


// Close character information

function closeCharacter() {

    document.getElementById("characterModal").style.display =
        "none";
}


// Close modal when clicking outside

window.onclick = function(event) {

    const modal =
        document.getElementById("characterModal");

    if (event.target === modal) {

        modal.style.display = "none";

    }

};