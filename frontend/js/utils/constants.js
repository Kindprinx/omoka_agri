// List of all 47 Kenyan Counties
export const KENYAN_COUNTIES = [
    "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo-Marakwet", "Embu", "Garissa",
    "Homa Bay", "Isiolo", "Kajiado", "Kakamega", "Kericho", "Kiambu", "Kilifi",
    "Kirinyaga", "Kisii", "Kisumu", "Kitui", "Kwale", "Laikipia", "Lamu",
    "Machakos", "Makueni", "Mandera", "Marsabit", "Meru", "Migori", "Mombasa",
    "Murang'a", "Nairobi", "Nakuru", "Nandi", "Narok", "Nyamira", "Nyandarua",
    "Nyeri", "Samburu", "Siaya", "Taita-Taveta", "Tana River", "Tharaka-Nithi",
    "Trans-Nzoia", "Turkana", "Uasin Gishu", "Vihiga", "Wajir", "West Pokot"
];

// Farm type options
export const FARM_TYPES = {
    crops: {
        label: "Crop Farming",
        icon: "🌽",
        description: "Growing vegetables, grains, or fruits"
    },
    livestock: {
        label: "Livestock",
        icon: "🐄",
        description: "Poultry, dairy, goats, or pigs"
    },
    mixed: {
        label: "Mixed Farming",
        icon: "🌿",
        description: "A combination of crops and animals"
    }
};

// Water source options
export const WATER_SOURCES = {
    borehole: {
        label: "Borehole",
        icon: "💧",
        description: "Consistent, reliable supply"
    },
    river: {
        label: "River / Stream",
        icon: "🌊",
        description: "Seasonal or perennial"
    },
    rainwater: {
        label: "Rainwater / Rain-fed",
        icon: "🌧️",
        description: "Dependent on rainfall"
    },
    municipal: {
        label: "Municipal / Piped",
        icon: "🏙️",
        description: "City or town water supply"
    }
};

// Experience levels
export const EXPERIENCE_LEVELS = {
    beginner: {
        label: "Complete Beginner",
        icon: "🌱",
        value: "First Timer",
        description: "I've never farmed before"
    },
    some_knowledge: {
        label: "Some Knowledge",
        icon: "📖",
        value: "Less than 1 year",
        description: "I've read about it or tried a small kitchen garden"
    },
    hands_on: {
        label: "Some Hands-On",
        icon: "🚜",
        value: "1-3 years",
        description: "I've managed a farm for 1–3 seasons"
    },
    experienced: {
        label: "Experienced",
        icon: "🏆",
        value: "3+ years",
        description: "I've been farming for 3+ years"
    }
};

// Goal options
export const GOALS = {
    safety: {
        label: "Safety First / Minimize Risk",
        icon: "🛡️",
        value: "Minimize Risk",
        description: "I want to protect my money above all else. Recommend the safest, most proven options."
    },
    profit: {
        label: "Maximize Profit",
        icon: "💰",
        value: "Maximize Profit",
        description: "I'm willing to take calculated risks for higher returns. Show me the high-value options."
    },
    learning: {
        label: "I Want to Learn",
        icon: "🎓",
        value: "Learning",
        description: "This is my first time. Help me learn the basics without losing everything."
    }
};
