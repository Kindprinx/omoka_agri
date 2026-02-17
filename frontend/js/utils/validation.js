// Form validation utilities

export function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

export function validateStep1(formData) {
    const errors = {};

    if (!formData.fullName || formData.fullName.trim().length < 2) {
        errors.fullName = 'Name must be at least 2 characters';
    }

    if (!formData.email || !isValidEmail(formData.email)) {
        errors.email = 'Please enter a valid email address';
    }

    return errors;
}

export function validateStep2(formData) {
    const errors = {};

    if (!formData.county) {
        errors.county = 'Please select your county';
    }

    if (!formData.subCounty || formData.subCounty.trim().length < 2) {
        errors.subCounty = 'Please enter your sub-county or area';
    }

    if (!formData.farmType) {
        errors.farmType = 'Please select a farm type';
    }

    return errors;
}

export function validateStep3(formData) {
    const errors = {};

    if (!formData.landSize || parseFloat(formData.landSize) <= 0) {
        errors.landSize = 'Land size must be greater than 0';
    }

    if (!formData.budget || parseFloat(formData.budget) < 5000) {
        errors.budget = 'Budget must be at least KES 5,000';
    }

    if (!formData.waterSource) {
        errors.waterSource = 'Please select a water source';
    }

    return errors;
}

export function validateStep4(formData) {
    const errors = {};

    if (!formData.experience) {
        errors.experience = 'Please select your experience level';
    }

    return errors;
}

export function validateStep5(formData) {
    const errors = {};

    if (!formData.goal) {
        errors.goal = 'Please select your primary goal';
    }

    return errors;
}

export function validateAllSteps(formData) {
    return {
        ...validateStep1(formData),
        ...validateStep2(formData),
        ...validateStep3(formData),
        ...validateStep4(formData),
        ...validateStep5(formData)
    };
}

export function formatCurrency(value) {
    return new Intl.NumberFormat('en-KE', {
        style: 'currency',
        currency: 'KES',
        minimumFractionDigits: 0
    }).format(value);
}
