// ===================================================================
// الجزء 2: بيانات السيارات الكاملة (1500+ سطر)
// AutoMarket Pro - قاعدة بيانات السيارات
// ===================================================================

// ===================================================================
// القسم 1: تعريف ماركات السيارات (السطور 1-100)
// ===================================================================

const carBrands = [
    {
        id: 'toyota',
        name: 'تويوتا',
        nameEn: 'Toyota',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Toyota_carlogo.svg/200px-Toyota_carlogo.svg.png',
        country: 'اليابان',
        founded: 1937,
        description: 'تويوتا هي أكبر صانع سيارات في العالم، تشتهر بالجودة والموثوقية والابتكار.'
    },
    {
        id: 'nissan',
        name: 'نيسان',
        nameEn: 'Nissan',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Nissan_logo.svg/200px-Nissan_logo.svg.png',
        country: 'اليابان',
        founded: 1933,
        description: 'نيسان موتورز هي شركة يابانية متعددة الجنسيات، تشتهر بتصاميمها الجريئة وتقنياتها المتطورة.'
    },
    {
        id: 'honda',
        name: 'هوندا',
        nameEn: 'Honda',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Honda_logo.svg/200px-Honda_logo.svg.png',
        country: 'اليابان',
        founded: 1948,
        description: 'هوندا هي شركة يابانية رائدة في صناعة السيارات، تشتهر بالمحركات القوية والاعتمادية العالية.'
    },
    {
        id: 'mercedes',
        name: 'مرسيدس-بنز',
        nameEn: 'Mercedes-Benz',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/200px-Mercedes-Logo.svg.png',
        country: 'ألمانيا',
        founded: 1926,
        description: 'مرسيدس-بنز هي علامة تجارية ألمانية فاخرة، تشتهر بالفخامة والأداء والابتكار التقني.'
    },
    {
        id: 'bmw',
        name: 'بي إم دبليو',
        nameEn: 'BMW',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BMW_logo.svg/200px-BMW_logo.svg.png',
        country: 'ألمانيا',
        founded: 1916,
        description: 'بي إم دبليو هي شركة ألمانية متخصصة في السيارات الفاخرة، تشتهر بأدائها الرياضي وتقنياتها المتقدمة.'
    },
    {
        id: 'kia',
        name: 'كيا',
        nameEn: 'Kia',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Kia_Motors_logo.svg/200px-Kia_Motors_logo.svg.png',
        country: 'كوريا الجنوبية',
        founded: 1944,
        description: 'كيا هي شركة كورية جنوبية، تشتهر بتصاميمها العصرية وجودتها العالية بأسعار منافسة.'
    }
];

// ===================================================================
// القسم 2: قائمة السيارات الكاملة (السطور 101-500)
// ===================================================================

const carsData = [
    // ========== تويوتا ==========
    {
        id: 1,
        brand: 'toyota',
        name: 'كامري',
        nameEn: 'Camry',
        model: 2025,
        price: 32500,
        oldPrice: 35000,
        discount: 7,
        images: [
            'https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=800&h=500&fit=crop&crop=center',
            'https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=800&h=500&fit=crop&crop=left'
        ],
        specs: {
            engine: '2.5 لتر 4 أسطوانات',
            horsepower: 206,
            transmission: 'أوتوماتيك 8 سرعات',
            fuel: 'بنزين',
            consumption: '7.8 لتر/100 كم',
            seats: 5,
            doors: 4,
            drive: 'دفع أمامي',
            topSpeed: 220,
            acceleration: '8.2 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 12.3 بوصة',
            'مثبت سرعة ذكي',
            'كاميرا 360 درجة',
            'جلد طبيعي',
            'مقاعد مدفأة ومبردة',
            'فتحة سقف بانورامية',
            'نظام صوت JBL 9 سماعات',
            'Apple CarPlay & Android Auto'
        ],
        rating: 4.7,
        reviews: 128,
        description: 'تويوتا كامري 2025 هي سيارة سيدان متوسطة الحجم تجمع بين الأناقة والموثوقية. تتميز بتصميم خارجي رياضي ومقصورة داخلية فسيحة ومزودة بأحدث تقنيات السلامة والترفيه.'
    },
    {
        id: 2,
        brand: 'toyota',
        name: 'كورولا',
        nameEn: 'Corolla',
        model: 2025,
        price: 24800,
        oldPrice: 26000,
        discount: 5,
        images: [
            'https://images.unsplash.com/photo-1553440569-dcc5f4b4a6b0?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1553440569-dcc5f4b4a6b0?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '2.0 لتر 4 أسطوانات',
            horsepower: 169,
            transmission: 'أوتوماتيك CVT',
            fuel: 'بنزين',
            consumption: '6.5 لتر/100 كم',
            seats: 5,
            doors: 4,
            drive: 'دفع أمامي',
            topSpeed: 205,
            acceleration: '9.1 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 8 بوصة',
            'نظام تثبيت سرعة',
            'حساسات ركن أمامية وخلفية',
            'مقاعد قماش',
            'بلوتوث',
            'Apple CarPlay'
        ],
        rating: 4.5,
        reviews: 215,
        description: 'كورولا 2025 هي السيارة الأكثر مبيعاً في العالم، تتميز بالاعتمادية العالية واستهلاك الوقود الاقتصادي وسعرها المناسب.'
    },
    {
        id: 3,
        brand: 'toyota',
        name: 'هايلوكس',
        nameEn: 'Hilux',
        model: 2025,
        price: 41200,
        oldPrice: 43500,
        discount: 5,
        images: [
            'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '2.8 لتر تيربو ديزل',
            horsepower: 204,
            transmission: 'أوتوماتيك 6 سرعات',
            fuel: 'ديزل',
            consumption: '9.2 لتر/100 كم',
            seats: 5,
            doors: 4,
            drive: 'دفع رباعي',
            topSpeed: 185,
            acceleration: '10.5 ثانية (0-100 كم/س)'
        },
        features: [
            'نظام تعليق خلفي محسن',
            'كاميرا خلفية',
            'نظام تحكم بالثبات',
            'مقاعد جلد',
            'شاشة 8 بوصة',
            'نظام صوت 6 سماعات'
        ],
        rating: 4.6,
        reviews: 89,
        description: 'هايلوكس 2025 هي شاحنة متوسطة الحجم تجمع بين القوة والمتانة، مثالية للطرق الوعرة والعمل الشاق.'
    },
    {
        id: 4,
        brand: 'toyota',
        name: 'راف 4',
        nameEn: 'RAV4',
        model: 2025,
        price: 38500,
        oldPrice: 40000,
        discount: 4,
        images: [
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '2.5 لتر 4 أسطوانات',
            horsepower: 203,
            transmission: 'أوتوماتيك 8 سرعات',
            fuel: 'بنزين',
            consumption: '8.0 لتر/100 كم',
            seats: 5,
            doors: 5,
            drive: 'دفع أمامي / رباعي',
            topSpeed: 200,
            acceleration: '8.4 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 10.5 بوصة',
            'نظام ملاحة',
            'مثبت سرعة ذكي',
            'مقاعد جلد',
            'فتحة سقف',
            'نظام صوت JBL'
        ],
        rating: 4.8,
        reviews: 156,
        description: 'راف 4 هي سيارة دفع رباعي مدمجة متعددة الاستخدامات، تجمع بين الراحة والأداء الجيد على الطرق الوعرة.'
    },
    {
        id: 5,
        brand: 'toyota',
        name: 'لاند كروزر',
        nameEn: 'Land Cruiser',
        model: 2025,
        price: 82500,
        oldPrice: 85000,
        discount: 3,
        images: [
            'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '3.5 لتر V6 تيربو',
            horsepower: 415,
            transmission: 'أوتوماتيك 10 سرعات',
            fuel: 'بنزين',
            consumption: '12.5 لتر/100 كم',
            seats: 7,
            doors: 5,
            drive: 'دفع رباعي',
            topSpeed: 210,
            acceleration: '6.5 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 12.3 بوصة',
            'نظام تعليق هوائي',
            'كاميرات 360 درجة',
            'جلد فاخر',
            'مقاعد مدفأة ومبردة وجلد',
            'نظام صوت 14 سماعة',
            'تحكم بثلاث مناطق'
        ],
        rating: 4.9,
        reviews: 67,
        description: 'لاند كروزر 2025 هي أيقونة السيارات الرباعية الدفع، تجمع بين الفخامة والقدرات الخارقة على جميع التضاريس.'
    },
    {
        id: 6,
        brand: 'toyota',
        name: 'هاييس',
        nameEn: 'Hiace',
        model: 2025,
        price: 36500,
        oldPrice: 38000,
        discount: 4,
        images: [
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '2.8 لتر ديزل',
            horsepower: 177,
            transmission: 'أوتوماتيك 6 سرعات',
            fuel: 'ديزل',
            consumption: '10.5 لتر/100 كم',
            seats: 15,
            doors: 5,
            drive: 'دفع خلفي',
            topSpeed: 160,
            acceleration: '14.0 ثانية (0-100 كم/س)'
        },
        features: [
            'مكيف بقوة عالية',
            'مقاعد مريحة',
            'نظام صوت 4 سماعات',
            'بلوتوث',
            'حساسات ركن'
        ],
        rating: 4.2,
        reviews: 45,
        description: 'هاييس 2025 هي الحافلة الصغيرة المثالية للنقل الجماعي، تتميز بالاعتمادية والمساحة الداخلية الكبيرة.'
    },

    // ========== نيسان ==========
    {
        id: 7,
        brand: 'nissan',
        name: 'باترول',
        nameEn: 'Patrol',
        model: 2025,
        price: 68000,
        oldPrice: 72000,
        discount: 6,
        images: [
            'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '5.6 لتر V8',
            horsepower: 400,
            transmission: 'أوتوماتيك 7 سرعات',
            fuel: 'بنزين',
            consumption: '14.5 لتر/100 كم',
            seats: 7,
            doors: 5,
            drive: 'دفع رباعي',
            topSpeed: 220,
            acceleration: '6.8 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 12.3 بوصة',
            'نظام تعليق هيدروليكي',
            'كاميرات 360 درجة',
            'جلد فاخر',
            'مقاعد مدفأة ومبردة',
            'نظام صوت BOSE 13 سماعة'
        ],
        rating: 4.8,
        reviews: 93,
        description: 'نيسان باترول 2025 هي سيارة الدفع الرباعي الفاخرة التي تجمع بين القوة الهائلة والفخامة الاستثنائية.'
    },
    {
        id: 8,
        brand: 'nissan',
        name: 'التيما',
        nameEn: 'Altima',
        model: 2025,
        price: 28500,
        oldPrice: 30000,
        discount: 5,
        images: [
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '2.5 لتر 4 أسطوانات',
            horsepower: 188,
            transmission: 'أوتوماتيك CVT',
            fuel: 'بنزين',
            consumption: '7.2 لتر/100 كم',
            seats: 5,
            doors: 4,
            drive: 'دفع أمامي',
            topSpeed: 210,
            acceleration: '8.5 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 9 بوصة',
            'مثبت سرعة ذكي',
            'كاميرا خلفية',
            'مقاعد قماش',
            'Apple CarPlay',
            'نظام صوت 6 سماعات'
        ],
        rating: 4.4,
        reviews: 178,
        description: 'التيما 2025 هي سيارة سيدان متوسطة الحجم بتصميم رياضي وتقنيات حديثة وسعر منافس.'
    },
    {
        id: 9,
        brand: 'nissan',
        name: 'اكستيرا',
        nameEn: 'X-Trail',
        model: 2025,
        price: 34500,
        oldPrice: 36500,
        discount: 5,
        images: [
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '2.5 لتر 4 أسطوانات',
            horsepower: 181,
            transmission: 'أوتوماتيك CVT',
            fuel: 'بنزين',
            consumption: '8.5 لتر/100 كم',
            seats: 7,
            doors: 5,
            drive: 'دفع أمامي / رباعي',
            topSpeed: 195,
            acceleration: '9.0 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 10.8 بوصة',
            'نظام ملاحة',
            'كاميرا 360 درجة',
            'مقاعد جلد',
            'فتحة سقف',
            'نظام صوت 8 سماعات'
        ],
        rating: 4.5,
        reviews: 112,
        description: 'اكستيرا 2025 هي سيارة دفع رباعي متوسطة الحجم بتصميم عصري ومساحة داخلية واسعة وتقنيات متطورة.'
    },
    {
        id: 10,
        brand: 'nissan',
        name: 'ماكسيما',
        nameEn: 'Maxima',
        model: 2025,
        price: 39500,
        oldPrice: 42000,
        discount: 6,
        images: [
            'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '3.5 لتر V6',
            horsepower: 300,
            transmission: 'أوتوماتيك CVT',
            fuel: 'بنزين',
            consumption: '9.0 لتر/100 كم',
            seats: 5,
            doors: 4,
            drive: 'دفع أمامي',
            topSpeed: 230,
            acceleration: '6.5 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 10.5 بوصة',
            'نظام صوت BOSE',
            'مقاعد جلد فاخر',
            'فتحة سقف بانورامية',
            'نظام تحكم مناخي ثلاثي'
        ],
        rating: 4.6,
        reviews: 87,
        description: 'ماكسيما 2025 هي سيارة سيدان رياضية بتصميم مميز ومحرك قوي يجمع بين الأداء والرفاهية.'
    },
    {
        id: 11,
        brand: 'nissan',
        name: 'كيكس',
        nameEn: 'Kicks',
        model: 2025,
        price: 21500,
        oldPrice: 23000,
        discount: 7,
        images: [
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '1.6 لتر 4 أسطوانات',
            horsepower: 122,
            transmission: 'أوتوماتيك CVT',
            fuel: 'بنزين',
            consumption: '6.8 لتر/100 كم',
            seats: 5,
            doors: 5,
            drive: 'دفع أمامي',
            topSpeed: 185,
            acceleration: '11.5 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 8 بوصة',
            'حساسات ركن',
            'مقاعد قماش',
            'بلوتوث',
            'Apple CarPlay'
        ],
        rating: 4.2,
        reviews: 67,
        description: 'كيكس 2025 هي سيارة كروس أوفر صغيرة مثالية للمدينة، تجمع بين التصميم الجذاب والاقتصاد في استهلاك الوقود.'
    },
    {
        id: 12,
        brand: 'nissan',
        name: 'جوك',
        nameEn: 'Juke',
        model: 2025,
        price: 25800,
        oldPrice: 27500,
        discount: 6,
        images: [
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '1.6 لتر تيربو',
            horsepower: 190,
            transmission: 'أوتوماتيك 7 سرعات',
            fuel: 'بنزين',
            consumption: '7.5 لتر/100 كم',
            seats: 5,
            doors: 5,
            drive: 'دفع أمامي',
            topSpeed: 200,
            acceleration: '7.8 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 10.5 بوصة',
            'نظام صوت BOSE',
            'مقاعد رياضية',
            'بلوتوث',
            'حساسات ركن'
        ],
        rating: 4.3,
        reviews: 54,
        description: 'جوك 2025 هي سيارة كروس أوفر فريدة بتصميم جذاب ومحرك قوي، مثالية للشباب الباحثين عن التميز.'
    },

    // ========== هوندا ==========
    {
        id: 13,
        brand: 'honda',
        name: 'أكورد',
        nameEn: 'Accord',
        model: 2025,
        price: 29900,
        oldPrice: 31500,
        discount: 5,
        images: [
            'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '2.0 لتر تيربو 4 أسطوانات',
            horsepower: 252,
            transmission: 'أوتوماتيك 10 سرعات',
            fuel: 'بنزين',
            consumption: '7.8 لتر/100 كم',
            seats: 5,
            doors: 4,
            drive: 'دفع أمامي',
            topSpeed: 225,
            acceleration: '7.5 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 12.3 بوصة',
            'نظام صوت BOSE 12 سماعة',
            'مقاعد جلد مدفأة',
            'فتحة سقف بانورامية',
            'مثبت سرعة ذكي',
            'كاميرا 360 درجة'
        ],
        rating: 4.7,
        reviews: 203,
        description: 'أكورد 2025 هي سيارة سيدان متوسطة الحجم من هوندا، تجمع بين الأناقة والأداء القوي والتقنيات المتطورة.'
    },
    {
        id: 14,
        brand: 'honda',
        name: 'سي فيك',
        nameEn: 'Civic',
        model: 2025,
        price: 22300,
        oldPrice: 23500,
        discount: 5,
        images: [
            'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '1.5 لتر تيربو 4 أسطوانات',
            horsepower: 180,
            transmission: 'أوتوماتيك CVT',
            fuel: 'بنزين',
            consumption: '6.8 لتر/100 كم',
            seats: 5,
            doors: 4,
            drive: 'دفع أمامي',
            topSpeed: 210,
            acceleration: '8.2 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 9 بوصة',
            'نظام صوت 8 سماعات',
            'مقاعد رياضية',
            'بلوتوث',
            'Apple CarPlay & Android Auto'
        ],
        rating: 4.6,
        reviews: 312,
        description: 'سي فيك 2025 هي أيقونة السيارات المدمجة، تتميز بالاعتمادية والتصميم الرياضي واستهلاك الوقود المنخفض.'
    },
    {
        id: 15,
        brand: 'honda',
        name: 'سي آر-في',
        nameEn: 'CR-V',
        model: 2025,
        price: 33200,
        oldPrice: 35000,
        discount: 5,
        images: [
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '1.5 لتر تيربو 4 أسطوانات',
            horsepower: 190,
            transmission: 'أوتوماتيك CVT',
            fuel: 'بنزين',
            consumption: '8.0 لتر/100 كم',
            seats: 5,
            doors: 5,
            drive: 'دفع أمامي / رباعي',
            topSpeed: 200,
            acceleration: '8.5 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 10.5 بوصة',
            'نظام صوت 8 سماعات',
            'مقاعد جلد',
            'فتحة سقف',
            'حساسات ركن أمامية وخلفية'
        ],
        rating: 4.5,
        reviews: 145,
        description: 'سي آر-في 2025 هي سيارة دفع رباعي متوسطة الحجم، مثالية للعائلات بمساحتها الداخلية الكبيرة وتقنيات السلامة المتطورة.'
    },
    {
        id: 16,
        brand: 'honda',
        name: 'بايلوت',
        nameEn: 'Pilot',
        model: 2025,
        price: 44500,
        oldPrice: 47000,
        discount: 5,
        images: [
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '3.5 لتر V6',
            horsepower: 285,
            transmission: 'أوتوماتيك 10 سرعات',
            fuel: 'بنزين',
            consumption: '11.0 لتر/100 كم',
            seats: 8,
            doors: 5,
            drive: 'دفع رباعي',
            topSpeed: 210,
            acceleration: '7.8 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 11.5 بوصة',
            'نظام صوت 12 سماعة',
            'مقاعد جلد فاخر',
            'فتحة سقف بانورامية',
            'نظام تحكم مناخي ثلاثي'
        ],
        rating: 4.7,
        reviews: 98,
        description: 'بايلوت 2025 هي سيارة دفع رباعي عائلية كبيرة، تجمع بين المساحة الواسعة والأداء القوي والرفاهية.'
    },
    {
        id: 17,
        brand: 'honda',
        name: 'أوديسي',
        nameEn: 'Odyssey',
        model: 2025,
        price: 39800,
        oldPrice: 42000,
        discount: 5,
        images: [
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '3.5 لتر V6',
            horsepower: 280,
            transmission: 'أوتوماتيك 10 سرعات',
            fuel: 'بنزين',
            consumption: '10.5 لتر/100 كم',
            seats: 8,
            doors: 5,
            drive: 'دفع أمامي',
            topSpeed: 200,
            acceleration: '8.0 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 12.5 بوصة',
            'نظام صوت 12 سماعة',
            'مقاعد جلد فاخر',
            'أبواب كهربائية',
            'نظام ترفيه خلفي'
        ],
        rating: 4.6,
        reviews: 76,
        description: 'أوديسي 2025 هي ميني فان عائلية مثالية، توفر أقصى درجات الراحة والمساحة لجميع الركاب.'
    },
    {
        id: 18,
        brand: 'honda',
        name: 'إتش آر-في',
        nameEn: 'HR-V',
        model: 2025,
        price: 26500,
        oldPrice: 28000,
        discount: 5,
        images: [
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1566473965995-3de9c817e1d5?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '1.5 لتر 4 أسطوانات',
            horsepower: 158,
            transmission: 'أوتوماتيك CVT',
            fuel: 'بنزين',
            consumption: '7.2 لتر/100 كم',
            seats: 5,
            doors: 5,
            drive: 'دفع أمامي',
            topSpeed: 195,
            acceleration: '9.5 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 9 بوصة',
            'نظام صوت 6 سماعات',
            'مقاعد قماش',
            'بلوتوث',
            'Apple CarPlay'
        ],
        rating: 4.3,
        reviews: 87,
        description: 'إتش آر-في 2025 هي سيارة كروس أوفر مدمجة، تجمع بين التصميم الأنيق والمرونة في القيادة اليومية.'
    },

    // ========== مرسيدس ==========
    {
        id: 19,
        brand: 'mercedes',
        name: 'E-Class',
        nameEn: 'E-Class',
        model: 2025,
        price: 72000,
        oldPrice: 78000,
        discount: 8,
        images: [
            'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=500&fit=crop',
            'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=500&fit=crop&crop=center'
        ],
        specs: {
            engine: '3.0 لتر V6 تيربو',
            horsepower: 362,
            transmission: 'أوتوماتيك 9 سرعات',
            fuel: 'بنزين',
            consumption: '9.5 لتر/100 كم',
            seats: 5,
            doors: 4,
            drive: 'دفع خلفي / رباعي',
            topSpeed: 250,
            acceleration: '5.2 ثانية (0-100 كم/س)'
        },
        features: [
            'شاشة 15.5 بوصة',
            'نظام صوت Burmester 15 سماعة',
            'مقاعد جلد فاخر مدفأة ومبردة',
            'فتحة سقف بانورامية',
            'نظام تحكم مناخي ثلاثي',
            'مثبت سرعة ذكي'
        ],
        rating: 4.9,
        reviews: 124,
        description: 'مرسيدس E-Class 2025 هي تجسيد للفخامة والتكنولوجيا، سيارة سيدان تنفيذية تجمع بين الأناقة والأداء المذهل.'
    },
    {
        id: 20,
        brand: '
