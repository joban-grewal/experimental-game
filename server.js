const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Data file paths
const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}

// Enhanced Plant Database with India-specific trees
const PLANT_DATABASE = [
  {
    id: 1,
    name: "Oak Tree",
    scientificName: "Quercus robur",
    emoji: "🌳",
    category: "Deciduous",
    origin: "Global",
    co2Absorption: 48,
    oxygenProduction: 260,
    waterNeeded: 40,
    nativeRegion: "Northern Hemisphere",
    growthRate: "slow",
    maxHeight: "40 meters",
    lifespan: "300+ years",
    ecologicalBenefits: [
      "Provides habitat for 500+ species",
      "Prevents soil erosion",
      "Improves air quality"
    ],
    funFact: "A single oak tree can produce 2000 acorns per year!",
    points: 50
  },
  {
    id: 2,
    name: "Pine Tree",
    scientificName: "Pinus sylvestris",
    emoji: "🌲",
    category: "Coniferous",
    origin: "Global",
    co2Absorption: 35,
    oxygenProduction: 240,
    waterNeeded: 30,
    nativeRegion: "Eurasia",
    growthRate: "medium",
    maxHeight: "25 meters",
    lifespan: "150-300 years",
    ecologicalBenefits: [
      "Windbreak protection",
      "Year-round shelter for wildlife",
      "Soil acidification"
    ],
    funFact: "Pine trees can survive in temperatures as low as -50°C!",
    points: 40
  },
  {
    id: 3,
    name: "Mangrove",
    scientificName: "Rhizophora mangle",
    emoji: "🌴",
    category: "Coastal",
    origin: "Global",
    co2Absorption: 70,
    oxygenProduction: 300,
    waterNeeded: 50,
    nativeRegion: "Tropical Coasts",
    growthRate: "fast",
    maxHeight: "20 meters",
    lifespan: "100+ years",
    ecologicalBenefits: [
      "Protects coastlines from erosion",
      "Filters water pollutants",
      "Storm surge protection"
    ],
    funFact: "Mangroves can filter salt from seawater to survive!",
    points: 75
  },
  {
    id: 4,
    name: "Bamboo",
    scientificName: "Bambusoideae",
    emoji: "🎋",
    category: "Grass",
    origin: "Asia",
    co2Absorption: 62,
    oxygenProduction: 320,
    waterNeeded: 35,
    nativeRegion: "Asia",
    growthRate: "very fast",
    maxHeight: "30 meters",
    lifespan: "50-120 years",
    ecologicalBenefits: [
      "35% more oxygen than trees",
      "Fastest growing plant",
      "Natural water purifier"
    ],
    funFact: "Some bamboo can grow 35 inches in a single day!",
    points: 60
  },
  {
    id: 5,
    name: "Banyan Tree",
    scientificName: "Ficus benghalensis",
    emoji: "🌳",
    category: "Deciduous",
    origin: "India",
    co2Absorption: 65,
    oxygenProduction: 310,
    waterNeeded: 45,
    nativeRegion: "Indian Subcontinent",
    growthRate: "medium",
    maxHeight: "30 meters",
    lifespan: "500+ years",
    ecologicalBenefits: [
      "National tree of India",
      "Provides shelter for numerous species",
      "Creates its own ecosystem"
    ],
    funFact: "A single Banyan tree can spread over several acres!",
    points: 80
  },
  {
    id: 6,
    name: "Neem Tree",
    scientificName: "Azadirachta indica",
    emoji: "🌿",
    category: "Evergreen",
    origin: "India",
    co2Absorption: 52,
    oxygenProduction: 280,
    waterNeeded: 25,
    nativeRegion: "Indian Subcontinent",
    growthRate: "fast",
    maxHeight: "20 meters",
    lifespan: "200+ years",
    ecologicalBenefits: [
      "Natural pesticide properties",
      "Medicinal uses in Ayurveda",
      "Improves soil fertility"
    ],
    funFact: "Every part of the Neem tree has medicinal properties!",
    points: 60
  },
  {
    id: 7,
    name: "Peepal Tree",
    scientificName: "Ficus religiosa",
    emoji: "🍃",
    category: "Deciduous",
    origin: "India",
    co2Absorption: 70,
    oxygenProduction: 340,
    waterNeeded: 40,
    nativeRegion: "Indian Subcontinent",
    growthRate: "medium",
    maxHeight: "25 meters",
    lifespan: "1000+ years",
    ecologicalBenefits: [
      "Releases oxygen 24 hours",
      "Sacred tree in Buddhism and Hinduism",
      "Reduces air pollution"
    ],
    funFact: "Peepal trees produce oxygen even at night!",
    points: 85
  },
  {
    id: 8,
    name: "Ashoka Tree",
    scientificName: "Saraca asoca",
    emoji: "🌺",
    category: "Evergreen",
    origin: "India",
    co2Absorption: 45,
    oxygenProduction: 250,
    waterNeeded: 35,
    nativeRegion: "Indian Subcontinent",
    growthRate: "slow",
    maxHeight: "10 meters",
    lifespan: "100+ years",
    ecologicalBenefits: [
      "Beautiful flowering tree",
      "Medicinal properties",
      "Attracts pollinators"
    ],
    funFact: "The Ashoka tree is mentioned in ancient Indian literature!",
    points: 55
  }
];

// Learning Modules
const LEARNING_MODULES = [
  {
    id: 1,
    title: "Ecosystem Basics",
    category: "Foundation",
    modules: [
      {
        id: "eco-1",
        title: "What is an Ecosystem?",
        content: {
          introduction: "An ecosystem is a community of living organisms interacting with their physical environment.",
          keyPoints: [
            "Biotic components: All living things (plants, animals, microorganisms)",
            "Abiotic components: Non-living things (water, air, soil, sunlight)",
            "Energy flow: Unidirectional from sun through producers to consumers",
            "Nutrient cycling: Circular movement of nutrients"
          ],
          examples: {
            natural: ["Forest", "Ocean", "Desert", "Grassland"],
            artificial: ["Aquarium", "Garden", "Crop field"]
          }
        },
        practicalTask: {
          id: "task-eco-1",
          title: "Create a Balanced Mini-Ecosystem",
          requirements: {
            minTrees: 5,
            minSpecies: 3,
            targetBiodiversity: 60,
            targetCO2: 200
          },
          reward: 100
        }
      },
      {
        id: "eco-2",
        title: "Food Chains and Food Webs",
        content: {
          introduction: "Energy flows through ecosystems via food chains and food webs.",
          keyPoints: [
            "Producers: Plants that make their own food",
            "Primary consumers: Herbivores that eat plants",
            "Secondary consumers: Carnivores that eat herbivores",
            "Decomposers: Break down dead organisms"
          ]
        },
        practicalTask: {
          id: "task-eco-2",
          title: "Build a Complete Food Chain",
          requirements: {
            minTrees: 8,
            diverseCategories: true,
            targetO2: 2000
          },
          reward: 150
        }
      }
    ]
  },
  {
    id: 2,
    title: "Carbon Cycle & Climate",
    category: "Environmental Science",
    modules: [
      {
        id: "carbon-1",
        title: "Understanding Carbon Sequestration",
        content: {
          introduction: "Trees act as carbon sinks, absorbing CO2 from the atmosphere through photosynthesis.",
          keyPoints: [
            "Photosynthesis: 6CO2 + 6H2O + light → C6H12O6 + 6O2",
            "Carbon storage in wood, leaves, roots, and soil",
            "One mature tree absorbs ~48 lbs CO2/year",
            "Forests store 45% of terrestrial carbon"
          ]
        },
        practicalTask: {
          id: "task-carbon-1",
          title: "Carbon Sink Forest",
          requirements: {
            targetCO2: 500,
            mixGrowthRates: true,
            minTrees: 10
          },
          reward: 200
        }
      }
    ]
  },
  {
    id: 3,
    title: "Biodiversity & Conservation",
    category: "Ecology",
    modules: [
      {
        id: "bio-1",
        title: "Importance of Biodiversity",
        content: {
          introduction: "Biodiversity is the variety of life forms in an ecosystem, essential for ecosystem health.",
          keyPoints: [
            "Genetic diversity within species",
            "Species diversity in communities",
            "Ecosystem diversity across landscapes",
            "Higher biodiversity = More resilient ecosystems"
          ]
        },
        practicalTask: {
          id: "task-bio-1",
          title: "Biodiversity Hotspot",
          requirements: {
            minSpecies: 6,
            targetBiodiversity: 80,
            useNativeSpecies: true
          },
          reward: 250
        }
      }
    ]
  }
];

// Ecosystem Challenges
const ECOSYSTEM_CHALLENGES = [
  {
    id: 1,
    title: "Urban Green Space",
    difficulty: "Beginner",
    description: "Design a small urban park that maximizes air purification",
    requirements: {
      minTrees: 5,
      targetCO2: 200,
      targetO2: 1000,
      maxWaterUsage: 150
    },
    reward: 100
  },
  {
    id: 2,
    title: "School Campus Ecosystem",
    difficulty: "Intermediate",
    description: "Create a diverse ecosystem for a school campus",
    requirements: {
      minSpecies: 6,
      targetBiodiversity: 70,
      includeNative: true,
      educationalValue: true
    },
    reward: 200
  },
  {
    id: 3,
    title: "Climate Resilient Forest",
    difficulty: "Advanced",
    description: "Design a forest that can withstand climate change",
    requirements: {
      minTrees: 15,
      targetCO2: 800,
      droughtTolerant: 60,
      mixedCategories: true
    },
    reward: 300
  }
];

// Initialize data storage
let users = [];
let gardens = [];
let plants = [];
let completedTasks = [];

// Load saved data
const loadData = (filename, defaultData = []) => {
  const filepath = path.join(DATA_DIR, filename);
  try {
    if (fs.existsSync(filepath)) {
      return JSON.parse(fs.readFileSync(filepath, 'utf8'));
    }
  } catch (error) {
    console.error(`Error loading ${filename}:`, error);
  }
  return defaultData;
};

const saveData = (filename, data) => {
  const filepath = path.join(DATA_DIR, filename);
  try {
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(`Error saving ${filename}:`, error);
  }
};

// Load all data
users = loadData('users.json', [{
  id: 1,
  name: "Student",
  email: "student@college.edu",
  level: 1,
  experience: 0,
  knowledge_points: 0,
  completedModules: [],
  completedTasks: [],
  statistics: {
    plantsGrown: 0,
    co2Absorbed: 0,
    oxygenProduced: 0,
    ecosystemsCreated: 0,
    highestBiodiversity: 0
  }
}]);

gardens = loadData('gardens.json');
plants = loadData('plants.json');
completedTasks = loadData('completedTasks.json');

// API ROUTES

// Get user profile
app.get('/api/user', (req, res) => {
  const user = users[0];
  res.json({
    ...user,
    level: Math.floor(user.knowledge_points / 1000) + 1
  });
});

// Get plant database
app.get('/api/plants/database', (req, res) => {
  res.json(PLANT_DATABASE);
});

// Get learning modules
app.get('/api/learning/modules', (req, res) => {
  res.json(LEARNING_MODULES);
});

// Mark module as complete
app.post('/api/learning/complete', (req, res) => {
  const { moduleId } = req.body;
  const user = users[0];
  
  if (!user.completedModules.includes(moduleId)) {
    user.completedModules.push(moduleId);
    user.knowledge_points += 50;
    user.experience += 100;
    saveData('users.json', users);
  }
  
  res.json({ success: true, knowledge_points: user.knowledge_points });
});

// Get ecosystem challenges
app.get('/api/ecosystem/challenges', (req, res) => {
  res.json(ECOSYSTEM_CHALLENGES);
});

// Get all gardens
app.get('/api/gardens', (req, res) => {
  res.json(gardens);
});

// Create garden
app.post('/api/gardens', (req, res) => {
  const { name, biome, purpose } = req.body;
  
  const newGarden = {
    id: Date.now(),
    name,
    biome,
    purpose,
    biodiversityIndex: 0,
    carbonOffset: 0,
    oxygenProduction: 0,
    waterUsage: 0,
    createdAt: new Date()
  };
  
  gardens.push(newGarden);
  users[0].statistics.ecosystemsCreated++;
  
  saveData('gardens.json', gardens);
  saveData('users.json', users);
  
  res.json(newGarden);
});

// Get plants for a garden
app.get('/api/gardens/:gardenId/plants', (req, res) => {
  const gardenId = parseInt(req.params.gardenId);
  const gardenPlants = plants.filter(p => p.gardenId === gardenId);
  res.json(gardenPlants);
});

// Plant a tree
app.post('/api/plants', (req, res) => {
  const { gardenId, plantId, x, y } = req.body;
  const user = users[0];
  const plantData = PLANT_DATABASE.find(p => p.id === plantId);
  
  if (!plantData) {
    return res.status(404).json({ error: "Plant not found" });
  }
  
  // Check if position is already occupied
  const existingPlant = plants.find(p => 
    p.gardenId === gardenId && p.x === x && p.y === y
  );
  
  if (existingPlant) {
    return res.status(400).json({ error: "Position already occupied" });
  }
  
  const newPlant = {
    id: Date.now(),
    gardenId,
    ...plantData,
    x,
    y,
    plantedAt: new Date()
  };
  
  plants.push(newPlant);
  
  // Update user statistics
  user.statistics.plantsGrown++;
  user.statistics.co2Absorbed += plantData.co2Absorption;
  user.statistics.oxygenProduced += plantData.oxygenProduction;
  user.knowledge_points += plantData.points;
  
  // Update garden metrics
  const garden = gardens.find(g => g.id === gardenId);
  if (garden) {
    const gardenPlants = plants.filter(p => p.gardenId === gardenId);
    const uniqueSpecies = new Set(gardenPlants.map(p => p.scientificName)).size;
    
    garden.biodiversityIndex = Math.min(100, (uniqueSpecies / gardenPlants.length) * 100 + (uniqueSpecies * 10));
    garden.carbonOffset += plantData.co2Absorption;
    garden.oxygenProduction += plantData.oxygenProduction;
    garden.waterUsage += plantData.waterNeeded;
    
    if (garden.biodiversityIndex > user.statistics.highestBiodiversity) {
      user.statistics.highestBiodiversity = garden.biodiversityIndex;
    }
  }
  
  saveData('plants.json', plants);
  saveData('users.json', users);
  saveData('gardens.json', gardens);
  
  res.json({
    plant: newPlant,
    environmentalImpact: {
      co2Reduction: plantData.co2Absorption,
      oxygenIncrease: plantData.oxygenProduction
    }
  });
});

// Validate task completion
app.post('/api/tasks/validate', (req, res) => {
  const { taskId, gardenId } = req.body;
  const user = users[0];
  const garden = gardens.find(g => g.id === gardenId);
  
  if (!garden) {
    return res.status(404).json({ error: "Garden not found" });
  }
  
  // Find task requirements
  let task = null;
  for (const module of LEARNING_MODULES) {
    for (const subModule of module.modules) {
      if (subModule.practicalTask && subModule.practicalTask.id === taskId) {
        task = subModule.practicalTask;
        break;
      }
    }
  }
  
  if (!task) {
    for (const challenge of ECOSYSTEM_CHALLENGES) {
      if (challenge.id === parseInt(taskId)) {
        task = challenge;
        break;
      }
    }
  }
  
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  
  // Validate requirements
  const gardenPlants = plants.filter(p => p.gardenId === gardenId);
  const uniqueSpecies = new Set(gardenPlants.map(p => p.scientificName)).size;
  
  const validation = {
    passed: true,
    feedback: []
  };
  
  // Check various requirements
  if (task.requirements.minTrees && gardenPlants.length < task.requirements.minTrees) {
    validation.passed = false;
    validation.feedback.push(`Need at least ${task.requirements.minTrees} trees (current: ${gardenPlants.length})`);
  }
  
  if (task.requirements.minSpecies && uniqueSpecies < task.requirements.minSpecies) {
    validation.passed = false;
    validation.feedback.push(`Need at least ${task.requirements.minSpecies} different species (current: ${uniqueSpecies})`);
  }
  
  if (task.requirements.targetBiodiversity && garden.biodiversityIndex < task.requirements.targetBiodiversity) {
    validation.passed = false;
    validation.feedback.push(`Biodiversity needs to be at least ${task.requirements.targetBiodiversity}% (current: ${garden.biodiversityIndex.toFixed(1)}%)`);
  }
  
  if (task.requirements.targetCO2 && garden.carbonOffset < task.requirements.targetCO2) {
    validation.passed = false;
    validation.feedback.push(`CO2 absorption needs to be at least ${task.requirements.targetCO2} lbs/year (current: ${garden.carbonOffset})`);
  }
  
  if (validation.passed) {
    if (!user.completedTasks.includes(taskId)) {
      user.completedTasks.push(taskId);
      user.knowledge_points += task.reward;
      completedTasks.push({
        userId: user.id,
        taskId,
        gardenId,
        completedAt: new Date()
      });
      
      saveData('users.json', users);
      saveData('completedTasks.json', completedTasks);
    }
    validation.feedback.push("Excellent work! Task completed successfully!");
  }
  
  res.json(validation);
});

// Get ecosystem analysis
app.get('/api/ecosystem/:gardenId', (req, res) => {
  const gardenId = parseInt(req.params.gardenId);
  const garden = gardens.find(g => g.id === gardenId);
  const gardenPlants = plants.filter(p => p.gardenId === gardenId);
  
  if (!garden) {
    return res.status(404).json({ error: "Garden not found" });
  }
  
  const uniqueSpecies = new Set(gardenPlants.map(p => p.scientificName)).size;
  const categories = {};
  gardenPlants.forEach(p => {
    categories[p.category] = (categories[p.category] || 0) + 1;
  });
  
  res.json({
    garden,
    metrics: {
      totalPlants: gardenPlants.length,
      uniqueSpecies,
      biodiversityIndex: garden.biodiversityIndex,
      co2Absorption: garden.carbonOffset,
      oxygenProduction: garden.oxygenProduction,
      waterUsage: garden.waterUsage,
      categories
    },
    recommendations: generateRecommendations(garden, gardenPlants)
  });
});

function generateRecommendations(garden, gardenPlants) {
  const recommendations = [];
  
  if (garden.biodiversityIndex < 60) {
    recommendations.push("Add more plant variety to improve ecosystem resilience");
  }
  
  if (!gardenPlants.some(p => p.origin === "India")) {
    recommendations.push("Include native Indian species for better local adaptation");
  }
  
  if (garden.waterUsage > 500) {
    recommendations.push("Consider adding more drought-resistant species");
  }
  
  return recommendations;
}

app.listen(PORT, () => {
  console.log(`🌍 EcoLearn Server running on http://localhost:${PORT}`);
});