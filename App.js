import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // State Management
  const [user, setUser] = useState(null);
  const [activeView, setActiveView] = useState('learn');
  const [showProfile, setShowProfile] = useState(false);
  
  // Learning State
  const [learningModules, setLearningModules] = useState([]);
  const [currentModule, setCurrentModule] = useState(null);
  
  // Ecosystem State
  const [gardens, setGardens] = useState([]);
  const [selectedGarden, setSelectedGarden] = useState(null);
  const [plantDatabase, setPlantDatabase] = useState([]);
  const [gardenPlants, setGardenPlants] = useState([]);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [ecosystemChallenges, setEcosystemChallenges] = useState([]);
  const [ecosystemAnalysis, setEcosystemAnalysis] = useState(null);
  
  // UI State
  const [notification, setNotification] = useState(null);
  const [showCreateGarden, setShowCreateGarden] = useState(false);

  const API_URL = 'http://localhost:5000/api';

  // Load initial data
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      await loadUser();
      await loadPlantDatabase();
      await loadLearningModules();
      await loadGardens();
      await loadChallenges();
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const loadUser = async () => {
    const response = await fetch(`${API_URL}/user`);
    const data = await response.json();
    setUser(data);
  };

  const loadPlantDatabase = async () => {
    const response = await fetch(`${API_URL}/plants/database`);
    const data = await response.json();
    setPlantDatabase(data);
  };

  const loadLearningModules = async () => {
    const response = await fetch(`${API_URL}/learning/modules`);
    const data = await response.json();
    setLearningModules(data);
  };

  const loadGardens = async () => {
    const response = await fetch(`${API_URL}/gardens`);
    const data = await response.json();
    setGardens(data);
  };

  const loadChallenges = async () => {
    const response = await fetch(`${API_URL}/ecosystem/challenges`);
    const data = await response.json();
    setEcosystemChallenges(data);
  };

  const loadGardenPlants = async (gardenId) => {
    const response = await fetch(`${API_URL}/gardens/${gardenId}/plants`);
    const data = await response.json();
    setGardenPlants(data);
  };

  const loadEcosystemAnalysis = async (gardenId) => {
    const response = await fetch(`${API_URL}/ecosystem/${gardenId}`);
    const data = await response.json();
    setEcosystemAnalysis(data);
  };

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const plantTree = async (x, y) => {
    if (!selectedGarden || !selectedPlant) {
      showNotification('Please select a plant and garden first', 'warning');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/plants`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gardenId: selectedGarden.id,
          plantId: selectedPlant.id,
          x,
          y
        })
      });

      if (!response.ok) {
        const error = await response.json();
        showNotification(error.error, 'error');
        return;
      }

      const data = await response.json();
      showNotification(
        `🌱 ${data.plant.name} planted! CO2: -${data.environmentalImpact.co2Reduction} lbs/year`,
        'success'
      );
      
      await loadGardenPlants(selectedGarden.id);
      await loadEcosystemAnalysis(selectedGarden.id);
      await loadUser();
      await loadGardens();
    } catch (error) {
      showNotification('Failed to plant tree', 'error');
    }
  };

  const createGarden = async (name, biome) => {
    try {
      const response = await fetch(`${API_URL}/gardens`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, biome, purpose: 'education' })
      });

      const data = await response.json();
      setGardens([...gardens, data]);
      setSelectedGarden(data);
      setShowCreateGarden(false);
      showNotification('🌍 Ecosystem created successfully!', 'success');
      await loadUser();
    } catch (error) {
      showNotification('Failed to create ecosystem', 'error');
    }
  };

  const completeModule = async (moduleId) => {
    try {
      const response = await fetch(`${API_URL}/learning/complete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ moduleId })
      });

      await loadUser();
      showNotification('Module completed! +50 Knowledge Points', 'success');
    } catch (error) {
      showNotification('Failed to complete module', 'error');
    }
  };

  const validateTask = async (taskId) => {
    if (!selectedGarden) {
      showNotification('Please select a garden first', 'warning');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/tasks/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId, gardenId: selectedGarden.id })
      });

      const data = await response.json();
      
      if (data.passed) {
        showNotification(data.feedback[0], 'success');
        await loadUser();
      } else {
        showNotification(data.feedback.join(' | '), 'warning');
      }
    } catch (error) {
      showNotification('Failed to validate task', 'error');
    }
  };

  // Profile Modal Component
  const ProfileModal = () => (
    <div className={`profile-modal ${showProfile ? 'active' : ''}`}>
      <div className="profile-content">
        <button className="close-btn" onClick={() => setShowProfile(false)}>×</button>
        <h2>Your Environmental Impact</h2>
        
        {user && (
          <div className="profile-stats">
            <div className="stat-section">
              <h3>📚 Knowledge Progress</h3>
              <div className="knowledge-bar">
                <div 
                  className="knowledge-fill" 
                  style={{width: `${(user.knowledge_points % 1000) / 10}%`}}
                ></div>
              </div>
              <p>Level {user.level} - {user.knowledge_points} points</p>
            </div>

            <div className="stat-section">
              <h3>🌍 Environmental Impact</h3>
              <div className="impact-grid">
                <div className="impact-item">
                  <span className="impact-value">{user.statistics.plantsGrown}</span>
                  <span className="impact-label">Trees Planted</span>
                </div>
                <div className="impact-item">
                  <span className="impact-value">{user.statistics.co2Absorbed}</span>
                  <span className="impact-label">CO2 Absorbed (lbs/yr)</span>
                </div>
                <div className="impact-item">
                  <span className="impact-value">{user.statistics.oxygenProduced}</span>
                  <span className="impact-label">O2 Produced (lbs/yr)</span>
                </div>
                <div className="impact-item">
                  <span className="impact-value">{user.statistics.highestBiodiversity}%</span>
                  <span className="impact-label">Best Biodiversity</span>
                </div>
              </div>
            </div>

            <div className="stat-section">
              <h3>🌳 Your Ecosystems</h3>
              {gardens.map(garden => (
                <div key={garden.id} className="ecosystem-summary">
                  <h4>{garden.name}</h4>
                  <div className="ecosystem-stats">
                    <span>🌿 {garden.biodiversityIndex?.toFixed(1)}%</span>
                    <span>💨 -{garden.carbonOffset} CO2</span>
                    <span>🌬️ +{garden.oxygenProduction} O2</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="stat-section">
              <h3>🏆 Achievements</h3>
              <p>Completed Modules: {user.completedModules?.length ?? 0}</p>
              <p>Completed Tasks: {user.completedTasks?.length ?? 0}</p>
              <p>Ecosystems Created: {user.statistics.ecosystemsCreated}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Learning View
  const LearningView = () => (
    <div className="learning-view">
      <div className="learning-sidebar">
        <h3>📚 Learning Modules</h3>
        {learningModules.map(category => (
          <div key={category.id} className="module-category">
            <h4>{category.category}</h4>
            {category.modules.map(module => (
              <div
                key={module.id}
                className={`module-item ${currentModule?.id === module.id ? 'active' : ''}`}
                onClick={() => setCurrentModule(module)}
              >
                <span>{module.title}</span>
                {user?.completedModules?.includes(module.id) && <span className="completed">✓</span>}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="learning-content">
        {currentModule ? (
          <>
            <h2>{currentModule.title}</h2>
            <div className="content-section">
              <p className="introduction">{currentModule.content.introduction}</p>
              
              {currentModule.content.keyPoints && (
                <div className="key-points">
                  <h3>Key Concepts:</h3>
                  <ul>
                    {currentModule.content.keyPoints.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}

              {currentModule.content.examples && (
                <div className="examples">
                  <h3>Examples:</h3>
                  {Object.entries(currentModule.content.examples).map(([type, examples]) => (
                    <div key={type}>
                      <h4>{type.charAt(0).toUpperCase() + type.slice(1)}:</h4>
                      <div className="example-chips">
                        {examples.map((ex, i) => (
                          <span key={i} className="chip">{ex}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {currentModule.practicalTask && (
                <div className="practical-task">
                  <h3>🎯 Practical Task: {currentModule.practicalTask.title}</h3>
                  <ul>
                    {Object.entries(currentModule.practicalTask.requirements).map(([key, value]) => (
                      <li key={key}>
                        {key}: {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value}
                      </li>
                    ))}
                  </ul>
                  <div className="task-actions">
                    <button 
                      className="action-btn"
                      onClick={() => {
                        setActiveView('ecosystem');
                        showNotification('Complete the task in Ecosystem builder!', 'info');
                      }}
                    >
                      Start Task →
                    </button>
                    <button 
                      className="validate-btn"
                      onClick={() => validateTask(currentModule.practicalTask.id)}
                    >
                      Validate Task
                    </button>
                  </div>
                </div>
              )}
            </div>

            {!user?.completedModules.includes(currentModule.id) && (
              <button 
                className="complete-btn"
                onClick={() => completeModule(currentModule.id)}
              >
                Mark as Complete
              </button>
            )}
          </>
        ) : (
          <div className="welcome-content">
            <h2>Welcome to EcoLearn!</h2>
            <p>Select a module from the sidebar to begin your environmental science journey.</p>
            <div className="feature-cards">
              <div className="feature-card">
                <h3>🌱 Interactive Learning</h3>
                <p>Learn through engaging content</p>
              </div>
              <div className="feature-card">
                <h3>🔬 Practical Application</h3>
                <p>Apply knowledge in ecosystem builder</p>
              </div>
              <div className="feature-card">
                <h3>📊 Track Progress</h3>
                <p>Monitor your environmental impact</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Ecosystem View
  const EcosystemView = () => {
    useEffect(() => {
      if (selectedGarden) {
        loadGardenPlants(selectedGarden.id);
        loadEcosystemAnalysis(selectedGarden.id);
      }
    }, [selectedGarden]);

    return (
      <div className="ecosystem-view">
        {/* Left Panel */}
        <div className="ecosystem-panel left-panel">
          <h3>🌍 Ecosystem Details</h3>
          
          {selectedGarden && ecosystemAnalysis ? (
            <>
              <div className="garden-info">
                <h4>{selectedGarden.name}</h4>
                <p className="biome">{selectedGarden.biome} biome</p>
              </div>

              <div className="metrics">
                <div className="metric">
                  <span className="metric-icon">🌳</span>
                  <div>
                    <span className="metric-value">{ecosystemAnalysis.metrics.totalPlants}</span>
                    <span className="metric-label">Total Plants</span>
                  </div>
                </div>
                <div className="metric">
                  <span className="metric-icon">🦋</span>
                  <div>
                    <span className="metric-value">{ecosystemAnalysis.metrics.biodiversityIndex?.toFixed(1)}%</span>
                    <span className="metric-label">Biodiversity</span>
                  </div>
                </div>
                <div className="metric">
                  <span className="metric-icon">💨</span>
                  <div>
                    <span className="metric-value">{ecosystemAnalysis.metrics.co2Absorption}</span>
                    <span className="metric-label">CO2 Absorbed</span>
                  </div>
                </div>
                <div className="metric">
                  <span className="metric-icon">🌬️</span>
                  <div>
                    <span className="metric-value">{ecosystemAnalysis.metrics.oxygenProduction}</span>
                    <span className="metric-label">O2 Produced</span>
                  </div>
                </div>
              </div>

              {ecosystemAnalysis.recommendations.length > 0 && (
                <div className="recommendations">
                  <h4>💡 Recommendations</h4>
                  {ecosystemAnalysis.recommendations.map((rec, i) => (
                    <p key={i}>{rec}</p>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p>Select or create an ecosystem</p>
          )}

          <div className="challenges">
            <h4>🎯 Challenges</h4>
            {ecosystemChallenges.map(challenge => (
              <div key={challenge.id} className="challenge-item">
                <h5>{challenge.title}</h5>
                <p className="difficulty">{challenge.difficulty}</p>
                <button 
                  className="validate-btn"
                  onClick={() => validateTask(challenge.id)}
                >
                  Validate
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Center - Garden Grid */}
        <div className="ecosystem-center">
          <div className="garden-tabs">
            {gardens.map(garden => (
              <button
                key={garden.id}
                className={`garden-tab ${selectedGarden?.id === garden.id ? 'active' : ''}`}
                onClick={() => setSelectedGarden(garden)}
              >
                {garden.name}
              </button>
            ))}
            <button 
              className="garden-tab add"
              onClick={() => setShowCreateGarden(true)}
            >
              + New
            </button>
          </div>

          {selectedGarden && (
            <div className="garden-grid">
              <h3>{selectedGarden.name}</h3>
              <div className="grid">
                {Array.from({length: 10}, (_, y) => (
                  <div key={y} className="grid-row">
                    {Array.from({length: 10}, (_, x) => {
                      const plant = gardenPlants.find(p => p.x === x && p.y === y);
                      return (
                        <div
                          key={`${x}-${y}`}
                          className={`grid-cell ${plant ? 'occupied' : ''}`}
                          onClick={() => !plant && plantTree(x, y)}
                          title={plant ? plant.name : 'Click to plant'}
                        >
                          {plant && <span className="plant-emoji">{plant.emoji}</span>}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
              <p className="grid-info">10x10 grid • Each cell = 10m²</p>
            </div>
          )}
        </div>

        {/* Right Panel */}
        <div className="ecosystem-panel right-panel">
          <h3>🌳 Plant Collection</h3>
          
          <div className="plant-filters">
            <button className="filter-btn active">All</button>
            <button className="filter-btn">India</button>
            <button className="filter-btn">Global</button>
          </div>

          <div className="plant-list">
            {plantDatabase.map(plant => (
              <div
                key={plant.id}
                className={`plant-card ${selectedPlant?.id === plant.id ? 'selected' : ''}`}
                onClick={() => setSelectedPlant(plant)}
              >
                <span className="plant-emoji">{plant.emoji}</span>
                <div className="plant-info">
                  <h4>{plant.name}</h4>
                  <p className="scientific">{plant.scientificName}</p>
                  <div className="plant-stats">
                    <span>CO2: -{plant.co2Absorption}</span>
                    <span>O2: +{plant.oxygenProduction}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="plant-details">
            {selectedPlant && (
              <>
                <h4>Selected: {selectedPlant.name}</h4>
                <p>{selectedPlant.funFact}</p>
                <p>Origin: {selectedPlant.origin}</p>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Create Garden Modal
  const CreateGardenModal = () => (
    showCreateGarden && (
      <div className="modal-overlay" onClick={() => setShowCreateGarden(false)}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <h3>Create New Ecosystem</h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            createGarden(formData.get('name'), formData.get('biome'));
          }}>
            <input 
              type="text" 
              name="name" 
              placeholder="Ecosystem name" 
              required 
            />
            <select name="biome" required>
              <option value="">Select biome</option>
              <option value="tropical">Tropical</option>
              <option value="temperate">Temperate</option>
              <option value="desert">Desert</option>
              <option value="wetland">Wetland</option>
            </select>
            <div className="modal-actions">
              <button type="submit">Create</button>
              <button type="button" onClick={() => setShowCreateGarden(false)}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    )
  );

  return (
    <div className="App">
      {/* Notification */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* Header */}
      <header className="app-header">
        <h1>🌍 EcoLearn</h1>
        <nav className="main-nav">
          <button 
            className={`nav-btn ${activeView === 'learn' ? 'active' : ''}`}
            onClick={() => setActiveView('learn')}
          >
            📚 Learn
          </button>
          <button 
            className={`nav-btn ${activeView === 'ecosystem' ? 'active' : ''}`}
            onClick={() => setActiveView('ecosystem')}
          >
            🌳 Ecosystem
          </button>
        </nav>
        <button className="profile-btn" onClick={() => setShowProfile(!showProfile)}>
          👤
          {user && <span className="level-badge">Lvl {user.level}</span>}
        </button>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {activeView === 'learn' && <LearningView />}
        {activeView === 'ecosystem' && <EcosystemView />}
      </main>

      {/* Modals */}
      <ProfileModal />
      <CreateGardenModal />
    </div>
  );
}

export default App;