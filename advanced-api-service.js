// Enhanced API Service with Advanced Features

import {
    AIRecommendationEngine,
    AnalyticsTracker,
    GamificationSystem,
    CacheManager,
    ExportUtility
} from './advanced-features.js';

class AdvancedApiService {
    constructor(baseURL = 'http://localhost:5000/api') {
        this.baseURL = baseURL;
        this.recommendationEngine = new AIRecommendationEngine();
        this.analytics = new AnalyticsTracker();
        this.gamification = new GamificationSystem();
        this.cache = new CacheManager();
    }

    // ===== RECOMMENDATION ENDPOINTS =====
    async getRecommendations(userProfile, limit = 5) {
        const cacheKey = `recommendations_${userProfile.id}`;
        
        // Check cache first
        const cached = await this.cache.get(cacheKey);
        if (cached) return cached;

        try {
            const schemes = await this.getSchemes({ limit: 50 });
            const recommendations = await this.recommendationEngine.getRecommendations(
                userProfile,
                schemes.data,
                limit
            );

            // Cache for 1 hour
            await this.cache.set(cacheKey, recommendations, 3600000);

            // Track recommendation view
            this.analytics.trackEvent('recommendations_generated', { count: recommendations.length });

            return recommendations;
        } catch (error) {
            console.error('Error generating recommendations:', error);
            throw error;
        }
    }

    // ===== ADVANCED SEARCH =====
    async advancedSearch(filters) {
        try {
            const response = await fetch(`${this.baseURL}/schemes/search`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(filters)
            });

            if (!response.ok) throw new Error('Search failed');
            const data = await response.json();

            // Track search
            this.analytics.trackSearch(filters.query || 'advanced search');

            return data;
        } catch (error) {
            console.error('Search error:', error);
            throw error;
        }
    }

    // ===== EXPORT FUNCTIONALITY =====
    async exportUserData(format = 'json') {
        try {
            const token = localStorage.getItem('authToken');
            const response = await fetch(`${this.baseURL}/users/export?format=${format}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) throw new Error('Export failed');

            const blob = await response.blob();
            const filename = `user_data_${new Date().toISOString()}.${format}`;
            ExportUtility.downloadFile(
                await blob.text(),
                filename,
                `application/${format}`
            );

            return filename;
        } catch (error) {
            console.error('Export error:', error);
            throw error;
        }
    }

    // ===== ANALYTICS ENDPOINTS =====
    async trackEvent(eventType, data = {}) {
        const event = this.analytics.trackEvent(eventType, data);

        // Also send to server
        try {
            await fetch(`${this.baseURL}/analytics/events`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(event)
            });
        } catch (error) {
            console.warn('Could not send analytics to server:', error);
        }

        return event;
    }

    async getUserAnalytics() {
        try {
            const response = await fetch(`${this.baseURL}/users/analytics`, {
                headers: this.getHeaders()
            });

            if (!response.ok) throw new Error('Failed to fetch analytics');
            return await response.json();
        } catch (error) {
            console.error('Analytics error:', error);
            throw error;
        }
    }

    // ===== GAMIFICATION ENDPOINTS =====
    async getUserStats() {
        const stats = this.gamification.getStats();
        return stats;
    }

    async getUserBadges() {
        return this.gamification.getBadges();
    }

    async getProgress() {
        return this.gamification.getProgress();
    }

    async trackUserAction(action) {
        const result = this.gamification.trackAction(action);

        // Sync with server
        try {
            await fetch(`${this.baseURL}/users/actions`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify({ action, result })
            });
        } catch (error) {
            console.warn('Could not sync action:', error);
        }

        return result;
    }

    // ===== COMPARISON ENDPOINTS =====
    async compareSchemes(schemeIds) {
        try {
            const response = await fetch(`${this.baseURL}/schemes/compare`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify({ schemeIds })
            });

            if (!response.ok) throw new Error('Comparison failed');
            return await response.json();
        } catch (error) {
            console.error('Comparison error:', error);
            throw error;
        }
    }

    // ===== NOTIFICATION ENDPOINTS =====
    async subscribeToNotifications(preferences) {
        try {
            const response = await fetch(`${this.baseURL}/notifications/subscribe`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(preferences)
            });

            if (!response.ok) throw new Error('Subscription failed');
            return await response.json();
        } catch (error) {
            console.error('Notification subscription error:', error);
            throw error;
        }
    }

    async getNotifications(limit = 10) {
        try {
            const response = await fetch(
                `${this.baseURL}/notifications?limit=${limit}`,
                { headers: this.getHeaders() }
            );

            if (!response.ok) throw new Error('Failed to fetch notifications');
            return await response.json();
        } catch (error) {
            console.error('Notification fetch error:', error);
            throw error;
        }
    }

    // ===== ADMIN ENDPOINTS =====
    async getAdminDashboard() {
        try {
            const response = await fetch(`${this.baseURL}/admin/dashboard`, {
                headers: this.getHeaders()
            });

            if (!response.ok) throw new Error('Admin access denied');
            return await response.json();
        } catch (error) {
            console.error('Admin dashboard error:', error);
            throw error;
        }
    }

    async createScheme(schemeData) {
        try {
            const response = await fetch(`${this.baseURL}/schemes`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(schemeData)
            });

            if (!response.ok) throw new Error('Scheme creation failed');
            return await response.json();
        } catch (error) {
            console.error('Scheme creation error:', error);
            throw error;
        }
    }

    async updateScheme(schemeId, schemeData) {
        try {
            const response = await fetch(`${this.baseURL}/schemes/${schemeId}`, {
                method: 'PUT',
                headers: this.getHeaders(),
                body: JSON.stringify(schemeData)
            });

            if (!response.ok) throw new Error('Scheme update failed');
            return await response.json();
        } catch (error) {
            console.error('Scheme update error:', error);
            throw error;
        }
    }

    async deleteScheme(schemeId) {
        try {
            const response = await fetch(`${this.baseURL}/schemes/${schemeId}`, {
                method: 'DELETE',
                headers: this.getHeaders()
            });

            if (!response.ok) throw new Error('Scheme deletion failed');
            return await response.json();
        } catch (error) {
            console.error('Scheme deletion error:', error);
            throw error;
        }
    }

    // ===== EXISTING METHODS =====
    async register(userData) {
        try {
            const response = await fetch(`${this.baseURL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            });

            const data = await response.json();
            if (response.ok) {
                localStorage.setItem('authToken', data.token);
                this.analytics.trackRegistration();
            }
            return data;
        } catch (error) {
            console.error('Registration error:', error);
            throw error;
        }
    }

    async login(email, password) {
        try {
            const response = await fetch(`${this.baseURL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();
            if (response.ok) {
                localStorage.setItem('authToken', data.token);
                this.analytics.trackLogin();
            }
            return data;
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    }

    async getSchemes(filters = {}) {
        try {
            const queryString = new URLSearchParams(filters).toString();
            const response = await fetch(
                `${this.baseURL}/schemes?${queryString}`,
                { headers: this.getHeaders() }
            );

            if (!response.ok) throw new Error('Failed to fetch schemes');
            return await response.json();
        } catch (error) {
            console.error('Schemes fetch error:', error);
            throw error;
        }
    }

    async saveScheme(schemeId) {
        try {
            const response = await fetch(`${this.baseURL}/schemes/${schemeId}/save`, {
                method: 'POST',
                headers: this.getHeaders()
            });

            if (!response.ok) throw new Error('Failed to save scheme');
            this.analytics.trackSchemeSave(schemeId);
            this.gamification.trackAction('save');
            return await response.json();
        } catch (error) {
            console.error('Save scheme error:', error);
            throw error;
        }
    }

    async unsaveScheme(schemeId) {
        try {
            const response = await fetch(`${this.baseURL}/schemes/${schemeId}/unsave`, {
                method: 'POST',
                headers: this.getHeaders()
            });

            if (!response.ok) throw new Error('Failed to unsave scheme');
            return await response.json();
        } catch (error) {
            console.error('Unsave scheme error:', error);
            throw error;
        }
    }

    async updateProfile(profileData) {
        try {
            const response = await fetch(`${this.baseURL}/users/profile`, {
                method: 'PUT',
                headers: this.getHeaders(),
                body: JSON.stringify(profileData)
            });

            if (!response.ok) throw new Error('Profile update failed');
            this.analytics.trackProfileUpdate();
            this.gamification.trackAction('profile');
            return await response.json();
        } catch (error) {
            console.error('Profile update error:', error);
            throw error;
        }
    }

    getHeaders() {
        const token = localStorage.getItem('authToken');
        return {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : ''
        };
    }
}

// Export for use in other files
export default new AdvancedApiService();
