const canvas = document.getElementById('bodyCanvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 600;
        canvas.height = 700;

        let currentSystem = 'nervous';
        let isAnimating = false;
        let animationFrame = 0;
        let currentLang = 'fr';

        const translations = {
            fr: {
                mainTitle: '🫀 Simulation Interactive du Corps Humain',
                darkMode: 'Mode Sombre',
                lightMode: 'Mode Clair',
                animate: 'Animer',
                pause: 'Pause',
                heroTitle: 'Explorez le Corps Humain',
                heroDesc: 'Une plateforme éducative interactive pour découvrir l\'anatomie, les organes et les systèmes biologiques de manière immersive et pédagogique.',
                exploreText: 'Commencer l\'exploration',
                canvasTitle: 'Modèle Anatomique Interactif',
                canvasDesc: 'Cliquez sur un système pour l\'explorer en détail',
                systemsTitle: '🧬 Systèmes',
                detailsTitle: 'Systèmes du Corps Humain',
                detailsDesc: 'Découvrez en détail chaque système et ses fonctions',
                factsTitle: '💡 Le Saviez-vous ?',
                footerTitle: '💼 Développeur du Projet',
                copyright1: '© 2024 Simulation Interactive du Corps Humain',
                copyright2: 'Projet éducatif - Sans finalité médicale ou diagnostique',
                systems: {
                    nervous: 'Système Nerveux',
                    cardio: 'Système Cardiovasculaire',
                    respiratory: 'Système Respiratoire',
                    digestive: 'Système Digestif',
                    urinary: 'Système Urinaire',
                    skeletal: 'Système Squelettique',
                    immune: 'Système Immunitaire'
                },
                cardTitles: {
                    nervous: 'Système Nerveux',
                    cardio: 'Système Cardiovasculaire',
                    respiratory: 'Système Respiratoire',
                    digestive: 'Système Digestif',
                    urinary: 'Système Urinaire',
                    skeletal: 'Système Squelettique',
                    immune: 'Système Immunitaire',
                    muscular: 'Système Musculaire'
                },
                cardDescs: {
                    nervous: 'Centre de contrôle et de communication du corps',
                    cardio: 'Transport du sang, oxygène et nutriments',
                    respiratory: 'Échanges gazeux et oxygénation du sang',
                    digestive: 'Transformation et absorption des nutriments',
                    urinary: 'Filtration et élimination des déchets',
                    skeletal: 'Structure, protection et mouvement',
                    immune: 'Défense contre les pathogènes',
                    muscular: 'Mouvement et maintien postural'
                },
                cardLists: {
                    nervous: [
                        'Cerveau - Traitement de l\'information',
                        'Cervelet - Coordination motrice',
                        'Moelle épinière - Transmission nerveuse',
                        'Nerfs périphériques - Communication'
                    ],
                    cardio: [
                        'Cœur - Pompe centrale (70 bpm)',
                        'Artères - Transport sang oxygéné',
                        'Veines - Retour sanguin',
                        'Capillaires - Échanges cellulaires'
                    ],
                    respiratory: [
                        'Poumons - Échange O₂/CO₂',
                        'Trachée - Conduit d\'air',
                        'Diaphragme - Muscle respiratoire',
                        'Alvéoles - 300 millions d\'unités'
                    ],
                    digestive: [
                        'Estomac - Digestion chimique',
                        'Intestin grêle - Absorption (6m)',
                        'Foie - Détoxification',
                        'Pancréas - Enzymes digestives'
                    ],
                    urinary: [
                        'Reins - Filtration (180L/jour)',
                        'Vessie - Stockage urine',
                        'Uretères - Transport',
                        'Néphrons - 1 million par rein'
                    ],
                    skeletal: [
                        'Os - 206 chez l\'adulte',
                        'Articulations - Mobilité',
                        'Moelle osseuse - Production sang',
                        'Cartilages - Amortisseurs'
                    ],
                    immune: [
                        'Globules blancs - Défenseurs',
                        'Anticorps - Reconnaissance',
                        'Lymphocytes - Mémoire immune',
                        'Rate - Filtration sanguine'
                    ],
                    muscular: [
                        'Muscles squelettiques - 640+',
                        'Muscle cardiaque - Cœur',
                        'Muscles lisses - Organes',
                        'Contraction - ATP énergie'
                    ]
                },
                facts: [
                    'Le cerveau humain contient environ <strong>86 milliards de neurones</strong> et consomme 20% de l\'énergie totale du corps.',
                    'Le cœur bat environ <strong>100,000 fois par jour</strong>, pompant 7,500 litres de sang à travers 96,000 km de vaisseaux.',
                    'Les os sont <strong>5 fois plus résistants que l\'acier</strong> de même densité, mais 4 fois plus légers.',
                    'Nous respirons environ <strong>20,000 fois par jour</strong>, traitant 11,000 litres d\'air quotidiennement.',
                    'Notre ADN, si déplié, <strong>mesurerait 2 mètres</strong> mais tient dans un noyau de 6 micromètres.',
                    'Le corps humain est composé de <strong>60% d\'eau</strong>, soit environ 42 litres pour un adulte moyen.'
                ]
            },
            en: {
                mainTitle: '🫀 Interactive Human Body Simulation',
                darkMode: 'Dark Mode',
                lightMode: 'Light Mode',
                animate: 'Animate',
                pause: 'Pause',
                heroTitle: 'Explore the Human Body',
                heroDesc: 'An interactive educational platform to discover anatomy, organs and biological systems in an immersive and educational way.',
                exploreText: 'Start Exploring',
                canvasTitle: 'Interactive Anatomical Model',
                canvasDesc: 'Click on a system to explore it in detail',
                systemsTitle: '🧬 Systems',
                detailsTitle: 'Human Body Systems',
                detailsDesc: 'Discover each system and its functions in detail',
                factsTitle: '💡 Did You Know?',
                footerTitle: '💼 Project Developer',
                copyright1: '© 2024 Interactive Human Body Simulation',
                copyright2: 'Educational project - Not for medical or diagnostic purposes',
                systems: {
                    nervous: 'Nervous System',
                    cardio: 'Cardiovascular System',
                    respiratory: 'Respiratory System',
                    digestive: 'Digestive System',
                    urinary: 'Urinary System',
                    skeletal: 'Skeletal System',
                    immune: 'Immune System'
                },
                cardTitles: {
                    nervous: 'Nervous System',
                    cardio: 'Cardiovascular System',
                    respiratory: 'Respiratory System',
                    digestive: 'Digestive System',
                    urinary: 'Urinary System',
                    skeletal: 'Skeletal System',
                    immune: 'Immune System',
                    muscular: 'Muscular System'
                },
                cardDescs: {
                    nervous: 'Body\'s control and communication center',
                    cardio: 'Transport of blood, oxygen and nutrients',
                    respiratory: 'Gas exchange and blood oxygenation',
                    digestive: 'Transformation and absorption of nutrients',
                    urinary: 'Filtration and waste elimination',
                    skeletal: 'Structure, protection and movement',
                    immune: 'Defense against pathogens',
                    muscular: 'Movement and postural maintenance'
                },
                cardLists: {
                    nervous: [
                        'Brain - Information processing',
                        'Cerebellum - Motor coordination',
                        'Spinal cord - Nerve transmission',
                        'Peripheral nerves - Communication'
                    ],
                    cardio: [
                        'Heart - Central pump (70 bpm)',
                        'Arteries - Oxygenated blood transport',
                        'Veins - Blood return',
                        'Capillaries - Cellular exchanges'
                    ],
                    respiratory: [
                        'Lungs - O₂/CO₂ exchange',
                        'Trachea - Air passage',
                        'Diaphragm - Respiratory muscle',
                        'Alveoli - 300 million units'
                    ],
                    digestive: [
                        'Stomach - Chemical digestion',
                        'Small intestine - Absorption (6m)',
                        'Liver - Detoxification',
                        'Pancreas - Digestive enzymes'
                    ],
                    urinary: [
                        'Kidneys - Filtration (180L/day)',
                        'Bladder - Urine storage',
                        'Ureters - Transport',
                        'Nephrons - 1 million per kidney'
                    ],
                    skeletal: [
                        'Bones - 206 in adults',
                        'Joints - Mobility',
                        'Bone marrow - Blood production',
                        'Cartilage - Shock absorbers'
                    ],
                    immune: [
                        'White blood cells - Defenders',
                        'Antibodies - Recognition',
                        'Lymphocytes - Immune memory',
                        'Spleen - Blood filtration'
                    ],
                    muscular: [
                        'Skeletal muscles - 640+',
                        'Cardiac muscle - Heart',
                        'Smooth muscles - Organs',
                        'Contraction - ATP energy'
                    ]
                },
                facts: [
                    'The human brain contains about <strong>86 billion neurons</strong> and consumes 20% of the body\'s total energy.',
                    'The heart beats about <strong>100,000 times per day</strong>, pumping 7,500 liters of blood through 96,000 km of vessels.',
                    'Bones are <strong>5 times stronger than steel</strong> of the same density, but 4 times lighter.',
                    'We breathe about <strong>20,000 times per day</strong>, processing 11,000 liters of air daily.',
                    'Our DNA, if unfolded, would <strong>measure 2 meters</strong> but fits in a 6 micrometer nucleus.',
                    'The human body is <strong>60% water</strong>, about 42 liters for an average adult.'
                ]
            }
        };

        const systemsData = {
            nervous: {
                name: {fr: 'Système Nerveux', en: 'Nervous System'},
                description: {
                    fr: 'Le système nerveux est le centre de contrôle du corps, responsable de la réception, du traitement et de la transmission des informations.',
                    en: 'The nervous system is the body\'s control center, responsible for receiving, processing and transmitting information.'
                },
                stats: [
                    { label: {fr: 'Vitesse signal', en: 'Signal speed'}, value: '120 m/s' },
                    { label: {fr: 'Neurones', en: 'Neurons'}, value: '86 milliards' },
                    { label: {fr: 'Poids cerveau', en: 'Brain weight'}, value: '1.4 kg' }
                ],
                color: '#E74C3C'
            },
            cardio: {
                name: {fr: 'Système Cardiovasculaire', en: 'Cardiovascular System'},
                description: {
                    fr: 'Responsable du transport du sang, de l\'oxygène et des nutriments dans tout le corps via le cœur et les vaisseaux sanguins.',
                    en: 'Responsible for transporting blood, oxygen and nutrients throughout the body via the heart and blood vessels.'
                },
                stats: [
                    { label: {fr: 'Battements/jour', en: 'Beats/day'}, value: '100,000' },
                    { label: {fr: 'Sang pompé/jour', en: 'Blood pumped/day'}, value: '7,500 L' },
                    { label: {fr: 'Vaisseaux', en: 'Vessels'}, value: '96,000 km' }
                ],
                color: '#E74C3C'
            },
            respiratory: {
                name: {fr: 'Système Respiratoire', en: 'Respiratory System'},
                description: {
                    fr: 'Permet les échanges gazeux entre l\'air et le sang, fournissant l\'oxygène nécessaire et éliminant le dioxyde de carbone.',
                    en: 'Allows gas exchange between air and blood, providing necessary oxygen and removing carbon dioxide.'
                },
                stats: [
                    { label: {fr: 'Respirations/jour', en: 'Breaths/day'}, value: '20,000' },
                    { label: {fr: 'Air traité/jour', en: 'Air processed/day'}, value: '11,000 L' },
                    { label: {fr: 'Alvéoles', en: 'Alveoli'}, value: '300 millions' }
                ],
                color: '#3498DB'
            },
            digestive: {
                name: {fr: 'Système Digestif', en: 'Digestive System'},
                description: {
                    fr: 'Transforme les aliments en nutriments absorbables et élimine les déchets non utilisés.',
                    en: 'Transforms food into absorbable nutrients and eliminates unused waste.'
                },
                stats: [
                    { label: {fr: 'Longueur totale', en: 'Total length'}, value: '9 mètres' },
                    { label: {fr: 'Temps digestion', en: 'Digestion time'}, value: '24-72h' },
                    { label: {fr: 'Enzymes', en: 'Enzymes'}, value: '20+ types' }
                ],
                color: '#F39C12'
            },
            urinary: {
                name: {fr: 'Système Urinaire', en: 'Urinary System'},
                description: {
                    fr: 'Filtre le sang, élimine les déchets et régule l\'équilibre hydrique et électrolytique du corps.',
                    en: 'Filters blood, eliminates waste and regulates the body\'s water and electrolyte balance.'
                },
                stats: [
                    { label: {fr: 'Filtration/jour', en: 'Filtration/day'}, value: '180 litres' },
                    { label: {fr: 'Urine produite', en: 'Urine produced'}, value: '1-2 litres' },
                    { label: {fr: 'Néphrons/rein', en: 'Nephrons/kidney'}, value: '1 million' }
                ],
                color: '#9B59B6'
            },
            skeletal: {
                name: {fr: 'Système Squelettique', en: 'Skeletal System'},
                description: {
                    fr: 'Fournit structure, protection des organes, stockage minéral et production de cellules sanguines.',
                    en: 'Provides structure, organ protection, mineral storage and blood cell production.'
                },
                stats: [
                    { label: {fr: 'Nombre d\'os', en: 'Number of bones'}, value: '206' },
                    { label: {fr: 'Os le plus long', en: 'Longest bone'}, value: 'Fémur 50cm' },
                    { label: {fr: 'Résistance', en: 'Strength'}, value: '5x acier' }
                ],
                color: '#95A5A6'
            },
            immune: {
                name: {fr: 'Système Immunitaire', en: 'Immune System'},
                description: {
                    fr: 'Défend le corps contre les infections, les maladies et les substances étrangères nuisibles.',
                    en: 'Defends the body against infections, diseases and harmful foreign substances.'
                },
                stats: [
                    { label: {fr: 'Globules blancs', en: 'White blood cells'}, value: '7,000/μL' },
                    { label: {fr: 'Types anticorps', en: 'Antibody types'}, value: '5 classes' },
                    { label: {fr: 'Réponse', en: 'Response'}, value: '< 24h' }
                ],
                color: '#2ECC71'
            }
        };

        function drawBody() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Dessiner une silhouette simple
            ctx.fillStyle = 'rgba(240, 217, 200, 0.3)';
            ctx.strokeStyle = '#c4b5a5';
            ctx.lineWidth = 2;
            
            // Tête
            ctx.beginPath();
            ctx.ellipse(300, 80, 60, 75, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            
            // Cou
            ctx.fillRect(275, 150, 50, 40);
            
            // Torse
            ctx.beginPath();
            ctx.moveTo(210, 190);
            ctx.lineTo(250, 380);
            ctx.lineTo(250, 480);
            ctx.lineTo(350, 480);
            ctx.lineTo(350, 380);
            ctx.lineTo(390, 190);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            
            // Bras
            ctx.fillRect(160, 210, 30, 180);
            ctx.fillRect(410, 210, 30, 180);
            
            // Jambes
            ctx.fillRect(255, 480, 40, 210);
            ctx.fillRect(305, 480, 40, 210);
            
            // Dessiner le système sélectionné
            drawSystem(currentSystem);
        }

        function drawSystem(system) {
            const data = systemsData[system];
            ctx.strokeStyle = data.color;
            ctx.fillStyle = data.color;
            ctx.lineWidth = 3;

            switch(system) {
                case 'nervous':
                    // Cerveau
                    if(isAnimating) {
                        const glow = 10 + Math.sin(animationFrame * 0.15) * 5;
                        ctx.shadowBlur = glow;
                        ctx.shadowColor = data.color;
                    }
                    ctx.beginPath();
                    ctx.arc(300, 80, 50, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.shadowBlur = 0;
                    
                    // Moelle épinière
                    ctx.fillRect(290, 150, 20, 330);
                    
                    // Nerfs
                    for(let i = 0; i < 10; i++) {
                        const y = 200 + i * 28;
                        const pulse = isAnimating ? Math.sin(animationFrame * 0.1 + i) * 5 : 0;
                        ctx.beginPath();
                        ctx.moveTo(290, y);
                        ctx.lineTo(230 + pulse, y + 15);
                        ctx.moveTo(310, y);
                        ctx.lineTo(370 - pulse, y + 15);
                        ctx.stroke();
                        
                        if(isAnimating) {
                            ctx.fillStyle = '#FFD700';
                            ctx.beginPath();
                            ctx.arc(230 + pulse, y + 15, 5, 0, Math.PI * 2);
                            ctx.arc(370 - pulse, y + 15, 5, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = data.color;
                        }
                    }
                    break;

                case 'cardio':
                    const heartbeat = isAnimating ? Math.abs(Math.sin(animationFrame * 0.15)) * 8 : 0;
                    
                    // Cœur battant
                    if(isAnimating) {
                        ctx.shadowBlur = 20 + heartbeat;
                        ctx.shadowColor = data.color;
                    }
                    
                    ctx.save();
                    ctx.translate(300, 280);
                    ctx.scale(1 + heartbeat / 50, 1 + heartbeat / 50);
                    ctx.beginPath();
                    ctx.moveTo(0, 15);
                    ctx.bezierCurveTo(-20, -8, -40, 0, -40, 25);
                    ctx.bezierCurveTo(-40, 42, -20, 58, 0, 75);
                    ctx.bezierCurveTo(20, 58, 40, 42, 40, 25);
                    ctx.bezierCurveTo(40, 0, 20, -8, 0, 15);
                    ctx.fill();
                    ctx.restore();
                    ctx.shadowBlur = 0;
                    
                    // Vaisseaux sanguins vers le haut
                    ctx.lineWidth = 5;
                    ctx.beginPath();
                    ctx.moveTo(300, 225);
                    ctx.lineTo(300, 180);
                    ctx.stroke();
                    
                    // Circulation sanguine vers le bas
                    for(let i = 0; i < 6; i++) {
                        ctx.beginPath();
                        ctx.moveTo(300, 360 + i * 18);
                        ctx.bezierCurveTo(270, 390 + i * 25, 260, 420 + i * 30, 255, 460);
                        ctx.stroke();
                        ctx.beginPath();
                        ctx.moveTo(300, 360 + i * 18);
                        ctx.bezierCurveTo(330, 390 + i * 25, 340, 420 + i * 30, 345, 460);
                        ctx.stroke();
                    }
                    
                    // Flux sanguin animé
                    if(isAnimating) {
                        const flow = (animationFrame % 100) / 100;
                        ctx.fillStyle = '#FF6B6B';
                        for(let i = 0; i < 8; i++) {
                            const y = 360 + flow * 150 + i * 25;
                            if(y < 650) {
                                ctx.beginPath();
                                ctx.arc(255 + (i % 2) * 90, y, 6, 0, Math.PI * 2);
                                ctx.fill();
                            }
                        }
                    }
                    break;

                case 'respiratory':
                    const breathe = isAnimating ? Math.sin(animationFrame * 0.03) * 12 : 0;
                    
                    // Trachée
                    ctx.fillRect(290, 180, 20, 80);
                    
                    // Bronches
                    ctx.lineWidth = 8;
                    ctx.beginPath();
                    ctx.moveTo(300, 260);
                    ctx.lineTo(260, 295);
                    ctx.moveTo(300, 260);
                    ctx.lineTo(340, 295);
                    ctx.stroke();
                    
                    // Poumons qui respirent
                    if(isAnimating) {
                        ctx.shadowBlur = 15;
                        ctx.shadowColor = data.color;
                    }
                    ctx.beginPath();
                    ctx.ellipse(260, 350 - breathe, 50, 85 + breathe, 0, 0, Math.PI * 2);
                    ctx.ellipse(340, 350 - breathe, 50, 85 + breathe, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.shadowBlur = 0;
                    
                    // Diaphragme
                    ctx.lineWidth = 5;
                    ctx.beginPath();
                    ctx.arc(300, 455 + breathe * 0.5, 85, 0, Math.PI);
                    ctx.stroke();
                    
                    // Particules d'oxygène
                    if(isAnimating) {
                        ctx.fillStyle = '#FFD700';
                        for(let i = 0; i < 6; i++) {
                            const y = 260 + (animationFrame + i * 30) % 200;
                            ctx.beginPath();
                            ctx.arc(260 + (i % 2) * 80, y, 4, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                    break;

                case 'digestive':
                    // Œsophage
                    ctx.fillRect(290, 180, 20, 65);
                    
                    // Estomac
                    ctx.beginPath();
                    ctx.ellipse(275, 280, 42, 55, -0.3, 0, Math.PI * 2);
                    ctx.fill();
                    
                    // Intestin grêle
                    ctx.lineWidth = 12;
                    ctx.beginPath();
                    ctx.moveTo(285, 330);
                    ctx.bezierCurveTo(230, 355, 225, 390, 250, 425);
                    ctx.bezierCurveTo(275, 460, 325, 460, 350, 425);
                    ctx.bezierCurveTo(375, 390, 370, 355, 315, 330);
                    ctx.stroke();
                    
                    // Gros intestin
                    ctx.lineWidth = 16;
                    ctx.strokeStyle = '#EA580C';
                    ctx.beginPath();
                    ctx.moveTo(230, 350);
                    ctx.lineTo(205, 410);
                    ctx.lineTo(205, 510);
                    ctx.lineTo(395, 510);
                    ctx.lineTo(395, 410);
                    ctx.lineTo(370, 350);
                    ctx.stroke();
                    
                    // Foie
                    ctx.fillStyle = '#92400E';
                    ctx.fillRect(325, 245, 70, 60);
                    
                    // Digestion animée
                    if(isAnimating) {
                        const digestFlow = (animationFrame % 150) / 150;
                        ctx.fillStyle = '#FBBF24';
                        ctx.beginPath();
                        ctx.arc(275, 265 + digestFlow * 85, 8, 0, Math.PI * 2);
                        ctx.fill();
                    }
                    break;

                case 'urinary':
                    // Reins
                    ctx.beginPath();
                    ctx.ellipse(250, 320, 32, 50, 0.3, 0, Math.PI * 2);
                    ctx.ellipse(350, 320, 32, 50, -0.3, 0, Math.PI * 2);
                    ctx.fill();
                    
                    // Structure interne des reins
                    ctx.fillStyle = '#7C3AED';
                    ctx.beginPath();
                    ctx.ellipse(250, 320, 18, 32, 0.3, 0, Math.PI * 2);
                    ctx.ellipse(350, 320, 18, 32, -0.3, 0, Math.PI * 2);
                    ctx.fill();
                    
                    ctx.fillStyle = data.color;
                    // Uretères
                    ctx.lineWidth = 6;
                    ctx.beginPath();
                    ctx.moveTo(246, 365);
                    ctx.bezierCurveTo(258, 408, 275, 445, 283, 480);
                    ctx.moveTo(354, 365);
                    ctx.bezierCurveTo(342, 408, 325, 445, 317, 480);
                    ctx.stroke();
                    
                    // Vessie
                    ctx.beginPath();
                    ctx.ellipse(300, 500, 40, 32, 0, 0, Math.PI * 2);
                    ctx.fill();
                    
                    // Filtration animée
                    if(isAnimating) {
                        const flow = (animationFrame % 80) / 80;
                        ctx.fillStyle = '#FBBF24';
                        const leftY = 365 + flow * 115;
                        const rightY = 365 + flow * 115;
                        ctx.beginPath();
                        ctx.arc(246 + flow * 37, leftY, 5, 0, Math.PI * 2);
                        ctx.arc(354 - flow * 37, rightY, 5, 0, Math.PI * 2);
                        ctx.fill();
                        
                        // Effet de filtration rénale
                        for(let i = 0; i < 6; i++) {
                            const angle = animationFrame * 0.05 + i * Math.PI / 3;
                            ctx.fillStyle = 'rgba(251, 191, 36, 0.4)';
                            ctx.beginPath();
                            ctx.arc(250 + Math.cos(angle) * 23, 320 + Math.sin(angle) * 36, 3, 0, Math.PI * 2);
                            ctx.arc(350 + Math.cos(angle) * 23, 320 + Math.sin(angle) * 36, 3, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                    break;

                case 'skeletal':
                    ctx.lineWidth = 6;
                    
                    // Crâne
                    ctx.beginPath();
                    ctx.arc(300, 80, 50, 0, Math.PI * 2);
                    ctx.stroke();
                    
                    // Orbites
                    ctx.fillStyle = '#475569';
                    ctx.beginPath();
                    ctx.arc(285, 75, 10, 0, Math.PI * 2);
                    ctx.arc(315, 75, 10, 0, Math.PI * 2);
                    ctx.fill();
                    
                    ctx.fillStyle = data.color;
                    // Colonne vertébrale
                    for(let i = 0; i < 14; i++) {
                        ctx.fillRect(290, 150 + i * 22, 20, 17);
                        ctx.strokeRect(292, 152 + i * 22, 16, 13);
                    }
                    
                    // Côtes
                    ctx.lineWidth = 4;
                    for(let i = 0; i < 7; i++) {
                        ctx.beginPath();
                        ctx.arc(300, 220 + i * 18, 63 - i * 5, 0.2, Math.PI - 0.2);
                        ctx.stroke();
                    }
                    
                    // Clavicules
                    ctx.lineWidth = 6;
                    ctx.beginPath();
                    ctx.moveTo(290, 200);
                    ctx.lineTo(230, 225);
                    ctx.moveTo(310, 200);
                    ctx.lineTo(370, 225);
                    ctx.stroke();
                    
                    // Bassin
                    ctx.beginPath();
                    ctx.ellipse(300, 450, 75, 40, 0, 0, Math.PI);
                    ctx.stroke();
                    
                    // Bras (humérus, radius, ulna)
                    ctx.lineWidth = 8;
                    ctx.beginPath();
                    ctx.moveTo(230, 225);
                    ctx.lineTo(220, 315);
                    ctx.moveTo(370, 225);
                    ctx.lineTo(380, 315);
                    ctx.stroke();
                    
                    ctx.lineWidth = 6;
                    ctx.beginPath();
                    ctx.moveTo(220, 315);
                    ctx.lineTo(208, 395);
                    ctx.moveTo(220, 315);
                    ctx.lineTo(215, 395);
                    ctx.moveTo(380, 315);
                    ctx.lineTo(392, 395);
                    ctx.moveTo(380, 315);
                    ctx.lineTo(385, 395);
                    ctx.stroke();
                    
                    // Jambes (fémur, tibia, fibula)
                    ctx.lineWidth = 10;
                    ctx.beginPath();
                    ctx.moveTo(270, 480);
                    ctx.lineTo(265, 575);
                    ctx.moveTo(330, 480);
                    ctx.lineTo(335, 575);
                    ctx.stroke();
                    
                    ctx.lineWidth = 8;
                    ctx.beginPath();
                    ctx.moveTo(265, 575);
                    ctx.lineTo(260, 660);
                    ctx.moveTo(265, 575);
                    ctx.lineTo(270, 660);
                    ctx.moveTo(335, 575);
                    ctx.lineTo(340, 660);
                    ctx.moveTo(335, 575);
                    ctx.lineTo(330, 660);
                    ctx.stroke();
                    
                    // Articulations animées
                    if(isAnimating) {
                        const joint = Math.sin(animationFrame * 0.1) * 3;
                        ctx.fillStyle = '#FBBF24';
                        ctx.beginPath();
                        ctx.arc(220, 315, 11 + joint, 0, Math.PI * 2);
                        ctx.arc(380, 315, 11 + joint, 0, Math.PI * 2);
                        ctx.arc(265, 575, 12 + joint, 0, Math.PI * 2);
                        ctx.arc(335, 575, 12 + joint, 0, Math.PI * 2);
                        ctx.fill();
                    }
                    break;

                case 'immune':
                    const nodes = [
                        {x: 275, y: 210}, {x: 325, y: 210},
                        {x: 250, y: 270}, {x: 350, y: 270},
                        {x: 260, y: 340}, {x: 340, y: 340},
                        {x: 240, y: 410}, {x: 360, y: 410},
                        {x: 270, y: 480}, {x: 330, y: 480}
                    ];
                    
                    // Réseau lymphatique
                    ctx.strokeStyle = 'rgba(46, 204, 113, 0.3)';
                    ctx.lineWidth = 3;
                    for(let i = 0; i < nodes.length - 1; i++) {
                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.lineTo(nodes[i+1].x, nodes[i+1].y);
                        ctx.stroke();
                        
                        if(i < nodes.length - 2) {
                            ctx.beginPath();
                            ctx.moveTo(nodes[i].x, nodes[i].y);
                            ctx.lineTo(nodes[i+2].x, nodes[i+2].y);
                            ctx.stroke();
                        }
                    }
                    
                    // Ganglions lymphatiques
                    ctx.fillStyle = data.color;
                    nodes.forEach(node => {
                        ctx.beginPath();
                        ctx.arc(node.x, node.y, 13, 0, Math.PI * 2);
                        ctx.fill();
                        
                        ctx.fillStyle = '#059669';
                        ctx.beginPath();
                        ctx.arc(node.x, node.y, 7, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.fillStyle = data.color;
                    });
                    
                    // Thymus
                    ctx.beginPath();
                    ctx.ellipse(300, 240, 27, 35, 0, 0, Math.PI * 2);
                    ctx.fill();
                    
                    // Rate
                    ctx.fillStyle = '#7C2D12';
                    ctx.fillRect(360, 300, 32, 63);
                    ctx.fillStyle = data.color;
                    ctx.fillRect(364, 304, 24, 55);
                    
                    // Moelle osseuse
                    ctx.fillStyle = '#DC2626';
                    ctx.fillRect(292, 210, 16, 85);
                    ctx.fillRect(260, 490, 16, 70);
                    ctx.fillRect(324, 490, 16, 70);
                    
                    // Réponse immunitaire animée
                    if(isAnimating) {
                        const activeNode = Math.floor(animationFrame / 30) % nodes.length;
                        
                        // Ganglion actif
                        ctx.fillStyle = '#FBBF24';
                        ctx.shadowBlur = 20;
                        ctx.shadowColor = '#FBBF24';
                        ctx.beginPath();
                        ctx.arc(nodes[activeNode].x, nodes[activeNode].y, 17, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.shadowBlur = 0;
                        
                        // Globules blancs en orbite
                        for(let i = 0; i < 8; i++) {
                            const angle = animationFrame * 0.05 + i * Math.PI / 4;
                            const radius = 23 + Math.sin(animationFrame * 0.1 + i) * 4;
                            const x = nodes[activeNode].x + Math.cos(angle) * radius;
                            const y = nodes[activeNode].y + Math.sin(angle) * radius;
                            
                            ctx.fillStyle = 'rgba(251, 191, 36, 0.8)';
                            ctx.beginPath();
                            ctx.arc(x, y, 5, 0, Math.PI * 2);
                            ctx.fill();
                        }
                        
                        // Anticorps en déplacement
                        for(let i = 0; i < 5; i++) {
                            const progress = ((animationFrame + i * 20) % 100) / 100;
                            if(activeNode < nodes.length - 1) {
                                const nextNode = nodes[activeNode + 1];
                                const x = nodes[activeNode].x + (nextNode.x - nodes[activeNode].x) * progress;
                                const y = nodes[activeNode].y + (nextNode.y - nodes[activeNode].y) * progress;
                                
                                ctx.fillStyle = '#10B981';
                                ctx.beginPath();
                                ctx.arc(x, y, 4, 0, Math.PI * 2);
                                ctx.fill();
                            }
                        }
                    }
                    break;
            }
        }

        function updateInfo(system) {
            const data = systemsData[system];
            const lang = currentLang;
            
            let statsHTML = '';
            data.stats.forEach(stat => {
                statsHTML += `
                    <div class="info-stat">
                        <span>${stat.label[lang]}</span>
                        <strong>${stat.value}</strong>
                    </div>
                `;
            });

            document.getElementById('infoPanel').innerHTML = `
                <h3>${data.name[lang]}</h3>
                <p>${data.description[lang]}</p>
                ${statsHTML}
            `;
        }

        function updateLanguage() {
            const lang = translations[currentLang];
            
            // Mettre à jour tous les textes de l'interface
            document.getElementById('langText').textContent = currentLang === 'fr' ? 'EN' : 'FR';
            document.getElementById('mainTitle').textContent = lang.mainTitle;
            document.getElementById('darkModeText').textContent = isDarkMode ? lang.lightMode : lang.darkMode;
            document.getElementById('heroTitle').textContent = lang.heroTitle;
            document.getElementById('heroDesc').textContent = lang.heroDesc;
            document.getElementById('exploreText').textContent = lang.exploreText;
            document.getElementById('canvasTitle').textContent = lang.canvasTitle;
            document.getElementById('canvasDesc').textContent = lang.canvasDesc;
            document.getElementById('systemsTitle').textContent = lang.systemsTitle;
            document.getElementById('detailsTitle').textContent = lang.detailsTitle;
            document.getElementById('detailsDesc').textContent = lang.detailsDesc;
            document.getElementById('factsTitle').textContent = lang.factsTitle;
            document.getElementById('animText').textContent = isAnimating ? lang.pause : lang.animate;
            document.getElementById('footerTitle').textContent = lang.footerTitle;
            document.getElementById('copyright1').textContent = lang.copyright1;
            document.getElementById('copyright2').textContent = lang.copyright2;
            
            // Mettre à jour les noms des systèmes dans la liste
            document.querySelectorAll('.sys-name').forEach((el, idx) => {
                const systems = ['nervous', 'cardio', 'respiratory', 'digestive', 'urinary', 'skeletal', 'immune'];
                el.textContent = lang.systems[systems[idx]];
            });
            
            // Mettre à jour les cartes de systèmes
            document.querySelectorAll('.card-title').forEach(el => {
                const cardType = el.getAttribute('data-card');
                el.textContent = lang.cardTitles[cardType];
            });
            
            document.querySelectorAll('.card-desc').forEach(el => {
                const cardType = el.getAttribute('data-card');
                el.textContent = lang.cardDescs[cardType];
            });
            
            document.querySelectorAll('.card-list-item').forEach(el => {
                const cardType = el.getAttribute('data-card');
                const index = parseInt(el.getAttribute('data-index'));
                el.textContent = lang.cardLists[cardType][index];
            });
            
            // Mettre à jour les faits
            document.querySelectorAll('.fact-text').forEach(el => {
                const factIndex = parseInt(el.getAttribute('data-fact'));
                el.innerHTML = lang.facts[factIndex];
            });
            
            // Mettre à jour le panneau d'info avec le système actuel
            updateInfo(currentSystem);
        }

        function animate() {
            if(isAnimating) {
                animationFrame++;
            }
            drawBody();
            requestAnimationFrame(animate);
        }

        // Event listeners
        document.querySelectorAll('.system-item').forEach(item => {
            item.addEventListener('click', () => {
                document.querySelectorAll('.system-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                currentSystem = item.dataset.system;
                updateInfo(currentSystem);
                drawBody();
            });
        });

        document.getElementById('animateBtn').addEventListener('click', () => {
            isAnimating = !isAnimating;
            const lang = translations[currentLang];
            document.getElementById('animText').textContent = isAnimating ? lang.pause : lang.animate;
        });

        let isDarkMode = false;
        document.getElementById('darkModeBtn').addEventListener('click', () => {
            isDarkMode = !isDarkMode;
            document.body.classList.toggle('dark-mode');
            const lang = translations[currentLang];
            document.getElementById('darkModeText').textContent = isDarkMode ? lang.lightMode : lang.darkMode;
            drawBody();
        });

        document.getElementById('langBtn').addEventListener('click', () => {
            currentLang = currentLang === 'fr' ? 'en' : 'fr';
            updateLanguage();
        });

        // Démarrer l'animation et dessiner
        drawBody();
        animate();
        
        // Animation automatique au démarrage pour montrer les effets
        setTimeout(() => {
            isAnimating = true;
            document.getElementById('animText').textContent = translations[currentLang].pause;}, 500);