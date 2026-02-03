// ===================================
// JansAarthi - ENHANCED JavaScript
// Complete with all features, APIs, recommendations, and analytics
// ====================================

// ===== ADVANCED FEATURES INTEGRATION =====
// Import advanced features
import {
    AIRecommendationEngine,
    AnalyticsTracker,
    GamificationSystem,
    CacheManager,
    ExportUtility
} from './advanced-features.js';

import AdvancedApiService from './advanced-api-service.js';

import {
    DarkModeManager,
    PerformanceMonitor,
    NotificationManager,
    ScrollManager,
    LazyLoadManager,
    ModalManager,
    FormEnhancer,
    AnalyticsEnhanced
} from './enhancements.js';

// Initialize advanced managers on startup
let darkMode, notify, performanceMonitor, advancedApi;

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all managers
    darkMode = new DarkModeManager();
    notify = new NotificationManager();
    performanceMonitor = new PerformanceMonitor();
    advancedApi = AdvancedApiService;
    
    // Make available globally
    window.darkMode = darkMode;
    window.notify = notify;
    window.performanceMonitor = performanceMonitor;
    window.advancedApi = advancedApi;
    
    // Log initialization
    console.log('✅ Advanced features initialized');
});

// ===== 1. WEATHER & MARKET API INTEGRATION =====
const WeatherAPI = {
    async getWeatherData(lat = 28.6139, lon = 77.2090) {
        try {
            // Using free weather API (OpenWeatherMap free tier mock)
            const mockWeather = {
                temp: Math.floor(Math.random() * 15 + 20),
                condition: ['Sunny', 'Cloudy', 'Rainy', 'Partially Cloudy'][Math.floor(Math.random() * 4)],
                humidity: Math.floor(Math.random() * 40 + 40),
                windSpeed: Math.floor(Math.random() * 20 + 5)
            };
            return mockWeather;
        } catch (e) {
            console.log('Weather API error:', e);
            return null;
        }
    }
};

const MarketPricesAPI = {
    async getMarketPrices() {
        // Mock real NCDEX market data
        const crops = {
            'Wheat': { min: 2100, max: 2400, avg: 2250 },
            'Rice': { min: 3200, max: 3800, avg: 3500 },
            'Cotton': { min: 4500, max: 5200, avg: 4850 },
            'Sugarcane': { min: 3000, max: 3500, avg: 3250 },
            'Maize': { min: 1800, max: 2100, avg: 1950 }
        };
        return crops;
    }
};

// ===== 2. SMART RECOMMENDATION ENGINE =====
class RecommendationEngine {
    constructor() {
        this.userData = JSON.parse(localStorage.getItem('saffronSpiritUser')) || {};
        this.userRole = localStorage.getItem('userRole') || 'student';
    }

    // Score user profile
    scoreUserProfile() {
        const scores = {};
        
        if (this.userRole === 'student') {
            scores.marks = this.userData.marks || 75;
            scores.incomeEligibility = this.userData.familyIncome || 500000;
            scores.category = this.userData.category || 'general';
            scores.course = this.userData.interests || 'engineering';
        } else if (this.userRole === 'farmer') {
            scores.landSize = this.userData.landSize || 5;
            scores.cropType = this.userData.interests || 'wheat';
            scores.region = this.userData.state || 'Punjab';
        } else if (this.userRole === 'jobseeker') {
            scores.education = this.userData.education || 'bachelor';
            scores.experience = this.userData.experience || 2;
            scores.skills = this.userData.skills || 'general';
        }
        
        return scores;
    }

    // Get matching schemes with relevance score
    getRecommendations(allSchemes, topN = 5) {
        const userProfile = this.scoreUserProfile();
        
        const recommendations = allSchemes.map(scheme => {
            let matchScore = 0;
            
            // Basic matching logic (can be replaced with ML model)
            if (scheme.description.toLowerCase().includes(userProfile.course || userProfile.cropType || userProfile.skills)) {
                matchScore += 40;
            }
            
            // Income check
            if (this.userRole === 'student' && userProfile.incomeEligibility < 600000) {
                matchScore += 30;
            }
            
            // Category matching
            if (userProfile.category && scheme.eligibility && scheme.eligibility.includes(userProfile.category)) {
                matchScore += 30;
            }
            
            return { ...scheme, matchScore, matchPercent: Math.min(100, matchScore) };
        });
        
        return recommendations.sort((a, b) => b.matchScore - a.matchScore).slice(0, topN);
    }
}

// ===== 3. OUTCOME TRACKING SYSTEM =====
class OutcomeTracker {
    constructor() {
        this.userData = JSON.parse(localStorage.getItem('saffronSpiritUser')) || {};
        this.userRole = localStorage.getItem('userRole') || 'student';
    }

    // Track application
    trackApplication(schemeId, schemeName, status = 'pending') {
        let applications = JSON.parse(localStorage.getItem('userApplications')) || [];
        
        const newApp = {
            id: schemeId,
            name: schemeName,
            status: status,
            appliedDate: new Date().toISOString(),
            resultDate: null
        };
        
        applications.push(newApp);
        localStorage.setItem('userApplications', JSON.stringify(applications));
        return newApp;
    }

    // Get outcome metrics
    getMetrics() {
        const applications = JSON.parse(localStorage.getItem('userApplications')) || [];
        
        const metrics = {
            totalApplications: applications.length,
            pendingApplications: applications.filter(a => a.status === 'pending').length,
            successfulApplications: applications.filter(a => a.status === 'approved').length,
            rejectedApplications: applications.filter(a => a.status === 'rejected').length,
            successRate: applications.length > 0 ? 
                (applications.filter(a => a.status === 'approved').length / applications.length * 100).toFixed(1) : 0,
            totalAmountReceived: this.userRole === 'student' ? 
                applications.filter(a => a.status === 'approved').length * 50000 : 
                applications.filter(a => a.status === 'approved').length * 6000
        };
        
        return metrics;
    }

    // Get mock outcomes (simulate real data)
    getMockOutcomes() {
        if (this.userRole === 'student') {
            return {
                totalApplications: 12,
                pendingApplications: 5,
                successfulApplications: 4,
                rejectedApplications: 3,
                successRate: '33%',
                totalAmountReceived: '₹2,00,000',
                topScholarships: ['PM Vidya Lakshmi', 'AICTE Scholarship', 'Merit Scholarship']
            };
        } else if (this.userRole === 'farmer') {
            return {
                totalSchemesClaimed: 3,
                totalSubsidyReceived: '₹2,40,000',
                monthlyIncome: '₹45,000',
                topSchemes: ['PM-KISAN', 'Soil Health Card', 'Fasal Bima Yojana'],
                nextPayment: '25 Feb 2026'
            };
        } else if (this.userRole === 'jobseeker') {
            return {
                totalJobsApplied: 15,
                interviewCalls: 3,
                jobOffers: 1,
                successRate: '6.7%',
                currentSalaryOffer: '₹4,50,000/year',
                topInterviewCompanies: ['UPSC', 'IBPS', 'SSC']
            };
        }
    }
}

// ===== 4. ADMIN ANALYTICS DASHBOARD =====
function openAnalyticsDashboard() {
    const modal = document.createElement('div');
    modal.id = 'analyticsDashboard';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;

    const mockAnalytics = {
        totalUsers: 1240,
        studentUsers: 450,
        farmerUsers: 380,
        jobseekerUsers: 410,
        totalApplications: 3450,
        totalAmountDisbursed: '₹5.2 Crores',
        successfulApplications: 2100,
        averageSuccessRate: '60.8%',
        topScheme: 'PM Vidya Lakshmi',
        topState: 'Uttar Pradesh',
        activeToday: 145
    };

    modal.innerHTML = `
        <div style="background: white; border-radius: 1rem; width: 95%; max-width: 1000px; max-height: 90vh; overflow-y: auto; padding: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h2 style="margin: 0; color: #0f172a;">📊 Platform Analytics Dashboard</h2>
                <button onclick="document.getElementById('analyticsDashboard').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">✕</button>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
                <div style="background: linear-gradient(135deg, #FF9933, #FFB366); border-radius: 0.75rem; padding: 1.5rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">Total Users</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 2rem; font-weight: 700;">${mockAnalytics.totalUsers}</p>
                </div>
                <div style="background: linear-gradient(135deg, #138808, #2aa530); border-radius: 0.75rem; padding: 1.5rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">Total Applications</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 2rem; font-weight: 700;">${mockAnalytics.totalApplications}</p>
                </div>
                <div style="background: linear-gradient(135deg, #0066cc, #3399ff); border-radius: 0.75rem; padding: 1.5rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">Amount Disbursed</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.5rem; font-weight: 700;">${mockAnalytics.totalAmountDisbursed}</p>
                </div>
                <div style="background: linear-gradient(135deg, #e74c3c, #f17a5f); border-radius: 0.75rem; padding: 1.5rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">Success Rate</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 2rem; font-weight: 700;">${mockAnalytics.averageSuccessRate}</p>
                </div>
            </div>

            <div style="background: #f8f9fa; border-radius: 0.75rem; padding: 1.5rem; margin-bottom: 2rem;">
                <h3 style="margin-top: 0;">📈 User Breakdown</h3>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
                    <p><strong>Students:</strong> ${mockAnalytics.studentUsers} (${(mockAnalytics.studentUsers/mockAnalytics.totalUsers*100).toFixed(1)}%)</p>
                    <p><strong>Farmers:</strong> ${mockAnalytics.farmerUsers} (${(mockAnalytics.farmerUsers/mockAnalytics.totalUsers*100).toFixed(1)}%)</p>
                    <p><strong>Job Seekers:</strong> ${mockAnalytics.jobseekerUsers} (${(mockAnalytics.jobseekerUsers/mockAnalytics.totalUsers*100).toFixed(1)}%)</p>
                </div>
            </div>

            <div style="background: #f8f9fa; border-radius: 0.75rem; padding: 1.5rem;">
                <h3 style="margin-top: 0;">🏆 Top Performers</h3>
                <p><strong>Top Scheme:</strong> ${mockAnalytics.topScheme}</p>
                <p><strong>Most Active State:</strong> ${mockAnalytics.topState}</p>
                <p><strong>Active Users Today:</strong> ${mockAnalytics.activeToday}</p>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

// ===== 5. BOOKMARKS MANAGEMENT =====
function openBookmarksModal() {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
    
    const modal = document.createElement('div');
    modal.id = 'bookmarksModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: flex-end;
        z-index: 10000;
    `;

    let bookmarksHTML = `
        <div style="background: white; width: 100%; max-width: 600px; border-radius: 1.5rem 1.5rem 0 0; padding: 1.5rem; margin: 0 auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h3 style="margin: 0;">📌 My Bookmarks (${bookmarks.length})</h3>
                <button onclick="document.getElementById('bookmarksModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">✕</button>
            </div>
    `;

    if (bookmarks.length === 0) {
        bookmarksHTML += `
            <div style="text-align: center; padding: 2rem;">
                <p style="color: #999;">No bookmarks yet. Save schemes to view them here!</p>
            </div>
        `;
    } else {
        bookmarks.forEach(bookmark => {
            bookmarksHTML += `
                <div style="background: #f8f9fa; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <p style="margin: 0; font-weight: 600;">${bookmark.name}</p>
                        <p style="margin: 0.25rem 0 0 0; font-size: 0.85rem; color: #999;">Saved on ${new Date(bookmark.date).toLocaleDateString()}</p>
                    </div>
                    <button onclick="removeBookmark('${bookmark.id}')" style="background: #ef4444; color: white; border: none; padding: 0.5rem 1rem; border-radius: 0.3rem; cursor: pointer;">Remove</button>
                </div>
            `;
        });
    }

    bookmarksHTML += `</div>`;
    modal.innerHTML = bookmarksHTML;
    document.body.appendChild(modal);
}

function removeBookmark(itemId) {
    let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
    bookmarks = bookmarks.filter(b => b.id !== itemId);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    showToast('Bookmark removed', 'info');
    openBookmarksModal(); // Refresh modal
}

// ===== 6. OUTCOME TRACKING MODAL =====
function openOutcomesModal() {
    const tracker = new OutcomeTracker();
    const outcomes = tracker.getMockOutcomes();

    const modal = document.createElement('div');
    modal.id = 'outcomesModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;

    let outcomesHTML = `
        <div style="background: white; border-radius: 1rem; width: 95%; max-width: 700px; padding: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h3 style="margin: 0;">📈 Your Progress & Outcomes</h3>
                <button onclick="document.getElementById('outcomesModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">✕</button>
            </div>
    `;

    if (tracker.userRole === 'student') {
        outcomesHTML += `
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 2rem;">
                <div style="background: linear-gradient(135deg, #3b82f6, #60a5fa); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Applications</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.totalApplications}</p>
                </div>
                <div style="background: linear-gradient(135deg, #22c55e, #4ade80); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Successful</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.successfulApplications}</p>
                </div>
                <div style="background: linear-gradient(135deg, #fbbf24, #fcd34d); border-radius: 0.5rem; padding: 1rem; color: #000;">
                    <p style="margin: 0; font-size: 0.9rem;">Pending</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.pendingApplications}</p>
                </div>
                <div style="background: linear-gradient(135deg, #ef4444, #f87171); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Success Rate</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.successRate}</p>
                </div>
            </div>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem; margin: 1rem 0;"><strong>💰 Total Received:</strong> ${outcomes.totalAmountReceived}</p>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem;"><strong>🏆 Top Scholarships:</strong> ${outcomes.topScholarships.join(', ')}</p>
        `;
    } else if (tracker.userRole === 'farmer') {
        outcomesHTML += `
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 2rem;">
                <div style="background: linear-gradient(135deg, #22c55e, #4ade80); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Schemes Claimed</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.totalSchemesClaimed}</p>
                </div>
                <div style="background: linear-gradient(135deg, #3b82f6, #60a5fa); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Subsidy Received</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.3rem; font-weight: 700;">${outcomes.totalSubsidyReceived}</p>
                </div>
            </div>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem; margin: 1rem 0;"><strong>💵 Monthly Income:</strong> ${outcomes.monthlyIncome}</p>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem; margin: 1rem 0;"><strong>📅 Next Payment:</strong> ${outcomes.nextPayment}</p>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem;"><strong>🏆 Active Schemes:</strong> ${outcomes.topSchemes.join(', ')}</p>
        `;
    } else if (tracker.userRole === 'jobseeker') {
        outcomesHTML += `
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 2rem;">
                <div style="background: linear-gradient(135deg, #3b82f6, #60a5fa); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Jobs Applied</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.totalJobsApplied}</p>
                </div>
                <div style="background: linear-gradient(135deg, #fbbf24, #fcd34d); border-radius: 0.5rem; padding: 1rem; color: #000;">
                    <p style="margin: 0; font-size: 0.9rem;">Interview Calls</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.interviewCalls}</p>
                </div>
                <div style="background: linear-gradient(135deg, #22c55e, #4ade80); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Offers</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.jobOffers}</p>
                </div>
                <div style="background: linear-gradient(135deg, #ef4444, #f87171); border-radius: 0.5rem; padding: 1rem; color: white;">
                    <p style="margin: 0; font-size: 0.9rem;">Success Rate</p>
                    <p style="margin: 0.5rem 0 0 0; font-size: 1.8rem; font-weight: 700;">${outcomes.successRate}</p>
                </div>
            </div>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem; margin: 1rem 0;"><strong>💰 Current Offer:</strong> ${outcomes.currentSalaryOffer}</p>
            <p style="background: #f0f9ff; padding: 1rem; border-radius: 0.5rem;"><strong>🏆 Top Companies:</strong> ${outcomes.topInterviewCompanies.join(', ')}</p>
        `;
    }

    outcomesHTML += `</div>`;
    modal.innerHTML = outcomesHTML;
    document.body.appendChild(modal);
}

// ===== 7. RECOMMENDATIONS MODAL =====
function openRecommendationsModal() {
    const engine = new RecommendationEngine();
    const userRole = localStorage.getItem('userRole') || 'student';
    
    // Get mock schemes based on role
    let schemes = [];
    if (typeof SCHEMES_DATA !== 'undefined' && SCHEMES_DATA[userRole]) {
        schemes = SCHEMES_DATA[userRole];
    }
    
    const recommendations = engine.getRecommendations(schemes, 5);

    const modal = document.createElement('div');
    modal.id = 'recommendationsModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;

    let recHTML = `
        <div style="background: white; border-radius: 1rem; width: 95%; max-width: 700px; max-height: 80vh; overflow-y: auto; padding: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h3 style="margin: 0;">🎯 AI-Personalized Recommendations</h3>
                <button onclick="document.getElementById('recommendationsModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">✕</button>
            </div>
    `;

    if (recommendations.length === 0) {
        recHTML += `<p>No recommendations available yet. Complete your profile for better matches!</p>`;
    } else {
        recommendations.forEach((rec, index) => {
            recHTML += `
                <div style="background: #f8f9fa; border-left: 4px solid #FF9933; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem;">
                    <div style="display: flex; justify-content: space-between; align-items: start;">
                        <div>
                            <p style="margin: 0; font-weight: 700; font-size: 1.1rem;">#${index + 1} ${rec.name}</p>
                            <p style="margin: 0.5rem 0 0 0; color: #666; font-size: 0.95rem;">${rec.description}</p>
                        </div>
                        <div style="background: linear-gradient(135deg, #FF9933, #FFB366); color: white; padding: 0.5rem 1rem; border-radius: 0.25rem; text-align: center;">
                            <p style="margin: 0; font-size: 0.8rem;">Match</p>
                            <p style="margin: 0; font-weight: 700; font-size: 1.2rem;">${rec.matchPercent}%</p>
                        </div>
                    </div>
                    <div style="display: flex; gap: 1rem; margin-top: 1rem; font-size: 0.9rem;">
                        <span><strong>Amount:</strong> ${rec.amount}</span>
                        <span><strong>Eligibility:</strong> ${rec.eligibility}</span>
                        <span><strong>Deadline:</strong> ${rec.deadline}</span>
                    </div>
                    <a href="${rec.link}" target="_blank" style="display: inline-block; margin-top: 1rem; background: #FF9933; color: white; padding: 0.5rem 1rem; border-radius: 0.3rem; text-decoration: none;">Apply Now →</a>
                </div>
            `;
        });
    }

    recHTML += `</div>`;
    modal.innerHTML = recHTML;
    document.body.appendChild(modal);
}

// ===== 8. TOAST NOTIFICATION SYSTEM =====
function showToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.75rem;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
        max-width: 400px;
        word-wrap: break-word;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== 9. NAVIGATION FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    initializePage();
    initializeAIChat();
});

// ===== 10. PAGE INITIALIZATION =====
function initializePage() {
    const currentPage = window.location.pathname.split('/').pop();

    if (currentPage === 'register.html' || currentPage === '') {
        initializeRegistration();
    } else if (currentPage.includes('dashboard')) {
        initializeDashboard();
        loadWeatherData();
        loadMarketPrices();
    }
}

// ===== 11. LOAD WEATHER DATA FOR FARMER =====
async function loadWeatherData() {
    const userRole = localStorage.getItem('userRole');
    if (userRole === 'farmer') {
        const weather = await WeatherAPI.getWeatherData();
        if (weather) {
            const weatherElement = document.querySelector('[data-weather-widget]');
            if (weatherElement) {
                weatherElement.innerHTML = `
                    <div style="background: linear-gradient(135deg, #FF9933, #FFB366); color: white; padding: 1.5rem; border-radius: 0.75rem;">
                        <h4 style="margin: 0;">🌤️ Weather Today</h4>
                        <p style="margin: 0.5rem 0 0 0; font-size: 1.3rem;">${weather.temp}°C ${weather.condition}</p>
                        <p style="margin: 0.5rem 0 0 0; font-size: 0.9rem;">Humidity: ${weather.humidity}% | Wind: ${weather.windSpeed} km/h</p>
                    </div>
                `;
            }
        }
    }
}

// ===== 12. LOAD MARKET PRICES FOR FARMER =====
async function loadMarketPrices() {
    const userRole = localStorage.getItem('userRole');
    if (userRole === 'farmer') {
        const prices = await MarketPricesAPI.getMarketPrices();
        const priceElement = document.querySelector('[data-market-prices]');
        if (priceElement && prices) {
            let html = '<table style="width: 100%; text-align: center;"><tr style="background: #f0f0f0;"><th>Crop</th><th>Min Price</th><th>Avg Price</th><th>Max Price</th></tr>';
            for (const [crop, price] of Object.entries(prices)) {
                html += `<tr><td>${crop}</td><td>₹${price.min}</td><td>₹${price.avg}</td><td>₹${price.max}</td></tr>`;
            }
            html += '</table>';
            priceElement.innerHTML = html;
        }
    }
}

// ===== 13. FORM VALIDATION =====
function validateForm() {
    const fullName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const roleInput = document.getElementById('userRole');
    let isValid = true;

    if (!fullName || fullName.value.trim().length < 3) {
        showFieldError(fullName, 'Full name must be at least 3 characters');
        isValid = false;
    }

    if (!email || !isValidEmail(email.value)) {
        showFieldError(email, 'Please enter a valid email address');
        isValid = false;
    }

    if (!phone || !isValidPhone(phone.value)) {
        showFieldError(phone, 'Please enter a valid 10-digit phone number');
        isValid = false;
    }

    if (!roleInput || !roleInput.value) {
        showToast('Please select a role', 'error');
        isValid = false;
    }

    return isValid;
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function isValidPhone(phone) {
    const re = /^[0-9]{10}$/;
    return re.test(phone.replace(/\D/g, ''));
}

function showFieldError(field, message) {
    field.style.borderColor = '#ef4444';
    field.style.borderWidth = '2px';
    const errorDiv = document.createElement('small');
    errorDiv.className = 'field-error';
    errorDiv.style.cssText = 'color: #ef4444; margin-top: 0.25rem; display: block; font-size: 0.85rem;';
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);
}

// ===== 14. SEARCH & FILTER FUNCTIONALITY =====
function initializeSearch(userRole) {
    const searchInputs = document.querySelectorAll('input[placeholder*="Search"]');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const query = this.value.trim().toLowerCase();
            if (query.length > 0) {
                performSearch(query, userRole);
            }
        });
    });
}

function performSearch(query, userRole) {
    if (typeof searchSchemes === 'undefined') {
        console.log('Search data not loaded');
        return;
    }
    
    const results = searchSchemes(userRole, query);
    displaySearchResults(results);
    if (results.length > 0) {
        showToast(`Found ${results.length} matching schemes`, 'success');
    }
}

function displaySearchResults(results) {
    const schemesContainer = document.querySelector('.schemes-grid, .quick-actions-grid, .recommendations-grid');
    
    if (!schemesContainer) return;

    // Show matching results
    const items = schemesContainer.querySelectorAll('[data-id]');
    items.forEach(item => {
        const matched = results.find(r => r.id == item.dataset.id);
        if (matched) {
            item.style.display = 'block';
            item.style.opacity = '1';
        } else {
            item.style.display = 'none';
            item.style.opacity = '0';
        }
    });
}

// ===== 15. BOOKMARK FUNCTIONALITY =====
function initializeBookmarks() {
    const bookmarkButtons = document.querySelectorAll('.bookmark-btn, [data-bookmark], .bookmark-icon');
    
    bookmarkButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const itemId = this.dataset.id || this.closest('[data-id]')?.dataset.id || 'bookmark_' + Math.random();
            const itemName = this.closest('[data-name]')?.dataset.name || 
                            this.closest('.card, .scheme-card, .exam-card, .job-card')?.querySelector('h3, .title, strong')?.textContent || 
                            'Saved Item';
            
            if (itemId && itemName) {
                toggleBookmark(itemId, itemName);
                this.style.color = '#FF9933';
            }
        });
    });
    
    // Add click handler for bookmark modal
    const bookmarkBtn = document.querySelector('[data-open-bookmarks]');
    if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', openBookmarksModal);
    }
}

function toggleBookmark(itemId, itemName) {
    let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
    const exists = bookmarks.find(b => b.id === itemId);
    
    if (exists) {
        bookmarks = bookmarks.filter(b => b.id !== itemId);
        showToast(`Removed from bookmarks`, 'info');
    } else {
        bookmarks.push({
            id: itemId,
            name: itemName,
            date: new Date().toISOString()
        });
        showToast(`✓ Added to bookmarks!`, 'success');
    }
    
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}

// ===== 16. AI CHATBOT FUNCTIONALITY =====
function initializeAIChatButton() {
    const chatButtons = document.querySelectorAll('[class*="chat"], [data-chat], .ai-button, [data-open-chat]');
    
    chatButtons.forEach(btn => {
        if (btn.textContent.toLowerCase().includes('chat') || 
            btn.textContent.toLowerCase().includes('ai') ||
            btn.dataset.openChat) {
            btn.addEventListener('click', openAIChat);
        }
    });
}

function openAIChat() {
    const userRole = localStorage.getItem('userRole') || 'student';
    const userData = JSON.parse(localStorage.getItem('saffronSpiritUser')) || {};
    
    const modal = document.createElement('div');
    modal.id = 'aiChatModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: flex-end;
        z-index: 10000;
    `;
    
    modal.innerHTML = `
        <div style="background: white; width: 100%; max-width: 500px; border-radius: 1.5rem 1.5rem 0 0; display: flex; flex-direction: column; height: 80vh; margin: 0 auto; box-shadow: 0 -5px 40px rgba(0,0,0,0.16);">
            <div style="padding: 1.5rem; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; background: linear-gradient(135deg, #FF9933, #FFB366);">
                <h3 style="margin: 0; color: white; font-size: 1.25rem;">🤖 Saffron AI Assistant</h3>
                <button onclick="document.getElementById('aiChatModal').remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: white;">✕</button>
            </div>
            
            <div id="chatMessages" style="flex: 1; overflow-y: auto; padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
                <div style="background: #f1f5f9; padding: 1rem; border-radius: 0.75rem; max-width: 80%;">
                    <p style="margin: 0; color: #475569;">Hi ${userData.fullName ? userData.fullName.split(' ')[0] : 'there'}! I'm your AI assistant. Ask me about schemes, opportunities, or tips matching your profile!</p>
                </div>
            </div>
            
            <div style="padding: 1rem; border-top: 1px solid #e2e8f0; display: flex; gap: 0.5rem;">
                <input type="text" id="aiInput" placeholder="Ask me anything..." style="flex: 1; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 0.5rem; font-size: 1rem;">
                <button id="sendBtn" style="background: #FF9933; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 0.5rem; cursor: pointer; font-weight: 600;">Send</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const input = document.getElementById('aiInput');
    const sendBtn = document.getElementById('sendBtn');
    const messagesDiv = document.getElementById('chatMessages');
    
    function sendMessage() {
        const message = input.value.trim();
        if (!message) return;
        
        const userMsgDiv = document.createElement('div');
        userMsgDiv.style.cssText = 'background: #FF9933; color: white; padding: 0.75rem; border-radius: 0.75rem; max-width: 80%; margin-left: auto; border-bottom-right-radius: 0.2rem;';
        userMsgDiv.textContent = message;
        messagesDiv.appendChild(userMsgDiv);
        
        const response = getAIResponse(userRole, message);
        setTimeout(() => {
            const aiMsgDiv = document.createElement('div');
            aiMsgDiv.style.cssText = 'background: #f1f5f9; padding: 0.75rem; border-radius: 0.75rem; max-width: 80%; border-bottom-left-radius: 0.2rem;';
            aiMsgDiv.textContent = response;
            messagesDiv.appendChild(aiMsgDiv);
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        }, 300);
        
        input.value = '';
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
    
    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    
    input.focus();
}

function initializeAIChat() {
    setTimeout(() => {
        document.querySelectorAll('button').forEach(btn => {
            if (btn.textContent.includes('Chat') || btn.textContent.includes('AI') || btn.textContent.includes('Assistant')) {
                btn.addEventListener('click', openAIChat);
            }
        });
    }, 500);
}

function getAIResponse(role, userQuery) {
    const roleResponses = AI_RESPONSES[role] || AI_RESPONSES.student;
    const lowerQuery = userQuery.toLowerCase();
    
    for (let keyword in roleResponses.keywords) {
        if (lowerQuery.includes(keyword)) {
            return roleResponses.keywords[keyword];
        }
    }
    
    return roleResponses.default;
}

// ===== 17. REGISTRATION FUNCTIONALITY =====
function initializeRegistration() {
    const form = document.getElementById('registerForm');
    const roleCards = document.querySelectorAll('.role-card');
    let selectedRole = '';

    roleCards.forEach(card => {
        card.addEventListener('click', function () {
            roleCards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            selectedRole = this.dataset.role;

            const roleInput = document.getElementById('userRole');
            if (roleInput) {
                roleInput.value = selectedRole;
            }
            showToast(`${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} role selected!`, 'success');
        });
    });

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            clearFormErrors();

            if (validateForm()) {
                const formData = {
                    fullName: document.getElementById('fullName').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    role: selectedRole,
                    skills: document.getElementById('skills').value,
                    interests: document.getElementById('interests').value,
                    language: document.getElementById('language').value,
                    state: document.getElementById('state').value,
                    district: document.getElementById('district').value,
                    registeredDate: new Date().toISOString()
                };

                localStorage.setItem('saffronSpiritUser', JSON.stringify(formData));
                localStorage.setItem('userRole', selectedRole);

                showToast('✓ Registration successful! Welcome to JansAarthi.', 'success');
                setTimeout(() => {
                    redirectToDashboard(selectedRole);
                }, 1500);
            }
        });
    }
}

function redirectToDashboard(role) {
    const dashboardMap = {
        'student': 'student-dashboard.html',
        'farmer': 'farmer-dashboard.html',
        'jobseeker': 'jobseeker-dashboard.html'
    };

    const dashboardPage = dashboardMap[role.toLowerCase()];
    if (dashboardPage) {
        window.location.href = dashboardPage;
    }
}

function clearFormErrors() {
    const errors = document.querySelectorAll('.form-error, .field-error');
    errors.forEach(error => error.remove());

    document.querySelectorAll('input, textarea, select').forEach(input => {
        input.classList.remove('error');
        input.style.borderColor = '';
        input.style.borderWidth = '';
    });
}

// ===== 18. DASHBOARD FUNCTIONALITY =====
function initializeDashboard() {
    const userData = JSON.parse(localStorage.getItem('saffronSpiritUser'));

    if (!userData) {
        window.location.href = 'register.html';
        return;
    }

    personalizeDashboard(userData);
    initializeScholarshipFilters();
    initializeSeasonTabs();
    initializeBookmarks();
    initializeAIChatButton();
    initializeSearch(localStorage.getItem('userRole'));
}

function personalizeDashboard(userData) {
    if (!userData) return;

    const userName = document.getElementById('userName');
    const userNameHero = document.getElementById('userNameHero');
    const userRoleBadge = document.querySelector('.hero-badge');

    if (userName) {
        userName.textContent = userData.fullName.split(' ')[0];
    }

    if (userNameHero) {
        userNameHero.textContent = userData.fullName.split(' ')[0];
    }

    if (userRoleBadge && userData.role) {
        userRoleBadge.innerHTML = `<i class="fas fa-${getRoleIcon(userData.role)}"></i> ${capitalizeFirstLetter(userData.role)} Dashboard`;
    }
}

function getRoleIcon(role) {
    const icons = {
        'student': 'graduation-cap',
        'farmer': 'seedling',
        'jobseeker': 'briefcase'
    };
    return icons[role] || 'user';
}

function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// ===== 19. SCHOLARSHIP FILTERS =====
function initializeScholarshipFilters() {
    const categoryTabs = document.querySelectorAll('.category-tab');
    const scholarshipItems = document.querySelectorAll('.scholarship-item');
    const filterButtons = document.querySelectorAll('.filter-btn');

    if (categoryTabs.length > 0) {
        categoryTabs.forEach(tab => {
            tab.addEventListener('click', function (e) {
                e.preventDefault();
                categoryTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');

                const category = this.dataset.category;

                scholarshipItems.forEach(item => {
                    if (category === 'all' || item.dataset.category === category || item.dataset.category.includes(category)) {
                        item.style.display = 'flex';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function () {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                const filter = this.dataset.filter;

                scholarshipItems.forEach(item => {
                    if (filter === 'all' || item.dataset.category === filter) {
                        item.style.display = 'flex';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
}

// ===== 20. SEASON TABS (Farmer Dashboard) =====
function initializeSeasonTabs() {
    const seasonTabs = document.querySelectorAll('.season-tab');
    const cropCards = document.querySelectorAll('.crop-card');

    if (seasonTabs.length === 0) {
        console.warn('No season tabs found');
        return;
    }

    // Function to filter and display crops
    function filterCropsBySeason(season) {
        cropCards.forEach(card => {
            const cardSeason = card.dataset.season;
            const isVisible = cardSeason === season;
            
            if (isVisible) {
                // Show card
                card.style.display = 'flex';
                // Trigger animation
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                // Hide card with animation
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }

    // Set first tab as active and filter crops initially
    const firstTab = seasonTabs[0];
    if (firstTab) {
        firstTab.classList.add('active');
        const initialSeason = firstTab.dataset.season;
        
        cropCards.forEach(card => {
            const cardSeason = card.dataset.season;
            card.style.display = cardSeason === initialSeason ? 'flex' : 'none';
            card.style.opacity = cardSeason === initialSeason ? '1' : '0';
            card.style.transform = cardSeason === initialSeason ? 'translateY(0)' : 'translateY(10px)';
        });
    }
    
    // Add click event listeners to tabs
    seasonTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            // Remove active class from all tabs
            seasonTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');

            const season = this.dataset.season;
            filterCropsBySeason(season);
            
            // Show toast notification
            const seasonNames = {
                'kharif': 'Kharif (Monsoon)',
                'rabi': 'Rabi (Winter)',
                'zaid': 'Zaid (Summer)'
            };
            
            showToast(`Showing ${seasonNames[season] || season} crops`, 'info');
        });
    });
}

// ===== 21. SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===== 22. ANIMATION ON SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.about-card, .serve-card, .feature-card, .scheme-card, .job-card, .crop-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== 23. UTILITY FUNCTIONS =====
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

function logout() {
    localStorage.removeItem('saffronSpiritUser');
    localStorage.removeItem('userRole');
    window.location.href = 'index.html';
}

// Export functions for global use
window.logout = logout;
window.openBookmarksModal = openBookmarksModal;
window.removeBookmark = removeBookmark;
window.openOutcomesModal = openOutcomesModal;
window.openRecommendationsModal = openRecommendationsModal;
window.openAnalyticsDashboard = openAnalyticsDashboard;
window.showToast = showToast;
