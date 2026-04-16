// src/data/services.js
export const services = [
    {
        id: 1,
        icon: 'Apple',
        title: 'Weight Optimization',
        desc: 'Sustainable fat loss and muscle gain through structured and scientifically-backed nutrition programs.',
        color: 'bg-[#e8f3ec] text-[#4a8c6a]',
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
        content: `
            <h3>Precision Weight Management</h3>
            <p>Weight optimization is more than just counting calories. It’s about metabolic health, hormonal balance, and sustainable lifestyle shifts. At SNL, we don’t believe in "crash diets." Our approach focuses on long-term vitality and energy levels.</p>
            <p>Our program begins with a comprehensive metabolic assessment, where we analyze your current body composition, metabolic rate, and personal health history to build a roadmap tailored specifically for your physiology.</p>
            <h3>What Our Program Includes:</h3>
            <ul>
                <li>Customized macronutrient distribution (Proteins, Carbs, Fats) based on your activity levels.</li>
                <li>Meal timing strategies to optimize insulin sensitivity and fat oxidation.</li>
                <li>Bi-weekly progress tracking and plan adjustments to prevent plateaus.</li>
                <li>Practical grocery lists and recipes that fit your busy schedule.</li>
            </ul>
        `,
        benefits: [
            'Sustainable fat loss without the "Yo-Yo" effect.',
            'Increased natural energy levels throughout the day.',
            'Better metabolic flexibility and metabolic health indicators.',
            'Improved body composition and muscle definition.'
        ],
        process: [
            { step: '01', title: 'Consultation', desc: 'A deep dive into your health history, goals, and current lifestyle habits.' },
            { step: '02', title: 'Plan Design', desc: 'Crafting your unique nutritional protocol backed by clinical research.' },
            { step: '03', title: 'Integration', desc: 'Practical tools and coaching to seamlessly integrate the plan into your life.' }
        ]
    },
    
    {
        id: 4,
        icon: 'Stethoscope',
        title: 'Clinical Nutrition',
        desc: 'Dietary management for diabetes, cardiovascular issues, PCOS, and gastrointestinal conditions.',
        color: 'bg-red-50 text-red-600',
        image: 'https://images.unsplash.com/photo-1505751172107-1606880da670?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
        content: `
            <h3>Nutrition as Medicine</h3>
            <p>Clinical nutrition involves the study of nutrients and how the body processes them for growth, maintenance, and repair, especially in the context of disease management. We use medical nutrition therapy (MNT) to help manage chronic conditions through dietary intervention.</p>
            <p>Specialized programs for: Type 2 Diabetes management, Lipid profile optimization (Cholesterol), Hypertensive management (DASH diet), and Food Intolerance / GI health (Low FODMAP protocols).</p>
        `,
        benefits: [
            'Better management of blood glucose and insulin levels.',
            'Reduced systemic inflammation through anti-inflammatory eating patterns.',
            'Optimized digestion and gut microbiome diversity.',
            'Sustainable management of lipid and blood pressure markers.'
        ],
        process: [
            { step: '01', title: 'Lab Review', desc: 'Analyzing your recent blood work and medical diagnosis with your doctor.' },
            { step: '02', title: 'Therapeutic Plan', desc: 'Building a meal plan designed to mitigate specific disease symptoms.' },
            { step: '03', title: 'Monitoring', desc: 'Close tracking of biomarker changes and symptom intensity level.' }
        ]
    },
    {
        id: 5,
        icon: 'Baby',
        title: 'Pediatric Health',
        desc: 'Fostering healthy eating habits and ensuring essential growth nutrients for infants and children.',
        color: 'bg-orange-50 text-orange-600',
        image: 'https://images.unsplash.com/photo-1476489529881-5482f1567086?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
        content: `
            <h3>Growing Strongest Minds & Bodies</h3>
            <p>The nutritional habits formed in childhood can last a lifetime. Pediatric health nutrition is about more than just "eating your veggies"—it's about ensuring children have the cognitive development fuels and physical growth building blocks they need.</p>
            <p>We help parents navigate picky eating, childhood obesity, food allergies, and the complexities of growth spurts with practical, kid-friendly meal solutions.</p>
        `,
        benefits: [
            'Improved focus and cognitive performance in school.',
            'Reduction in digestive issues and childhood "mystery" allergies.',
            'Stable energy levels throughout the day without sugar crashes.',
            'Education for parents on building a positive food environment.'
        ],
        process: [
            { step: '01', title: 'Habit Audit', desc: 'Understanding the current family food environment and child behavior.' },
            { step: '02', title: 'Fun Nutrition', desc: 'Creating fun, colorful, and nutrient-dense meal strategies.' },
            { step: '03', title: 'Sustain', desc: 'Ongoing support for shifting family dynamics and growth phases.' }
        ]
    },
    {
        id: 6,
        icon: 'Leaf',
        title: 'Plant-Based Nutrition',
        desc: 'Safely navigating vegan diets, preventing micronutrient deficiencies, and optimizing plant protein.',
        color: 'bg-[#e8f3ec] text-[#4a8c6a]',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
        content: `
            <h3>Ethical & Efficient Fueling</h3>
            <p>Transitioning to or maintaining a plant-based diet requires careful planning to ensure you’re not missing out on key nutrients like B12, Iron, Zinc, and Omega-3s. We provide the roadmap to ensure your vegan or vegetarian journey is as healthy as it is ethical.</p>
            <p>From plant-based protein optimization for muscle building to anti-inflammatory vegan protocols, we cover the full spectrum of plant-centric living.</p>
        `,
        benefits: [
            'Prevention of common nutrient deficiencies (B12, Iron, etc).',
            'Optimization of plant-based protein intake for physical goals.',
            'Lowered risk of heart disease and metabolic disorders.',
            'Improved environmental footprint through sustainable eating.'
        ],
        process: [
            { step: '01', title: 'Goal Setting', desc: 'Defining your degree of plant-based transition (Vegan, Veg, flexi).' },
            { step: '02', title: 'Nutrient Map', desc: 'Mapping out whole-food sources for potential bridge nutrients.' },
            { step: '03', title: 'Integration', desc: 'Teaching cooking techniques and supplement protocols for consistency.' }
        ]
    }
];
