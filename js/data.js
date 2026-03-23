/**
 * Demo data and in-memory store for MVP (no API/DB)
 */
const DataStore = {
  posts: [
    {
      id: '1',
      media: [{ type: 'placeholder', url: null }],
      caption: 'Morning vibes ☀️ Starting the day with fresh energy and big goals. What are you working on today? #MondayMotivation #Productivity',
      status: 'published',
      scheduledAt: null,
      publishedAt: '2025-03-22T09:00:00',
      platforms: ['instagram'],
      createdAt: '2025-03-20T10:00:00'
    },
    {
      id: '2',
      media: [{ type: 'placeholder', url: null }],
      caption: 'Behind the scenes of our latest project 🎨 Creative process in action. Sometimes the mess leads to the best results!',
      status: 'scheduled',
      scheduledAt: '2025-03-24T14:00:00',
      publishedAt: null,
      platforms: ['instagram', 'facebook'],
      createdAt: '2025-03-21T15:30:00'
    },
    {
      id: '3',
      media: [{ type: 'placeholder', url: null }],
      caption: '',
      status: 'draft',
      scheduledAt: null,
      publishedAt: null,
      platforms: ['instagram'],
      createdAt: '2025-03-23T08:00:00'
    }
  ],

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  },

  getAll() {
    return [...this.posts];
  },

  getById(id) {
    return this.posts.find(p => p.id === id) || null;
  },

  add(post) {
    const newPost = {
      ...post,
      id: post.id || this.generateId(),
      createdAt: new Date().toISOString()
    };
    this.posts.unshift(newPost);
    return newPost;
  },

  update(id, updates) {
    const idx = this.posts.findIndex(p => p.id === id);
    if (idx === -1) return null;
    this.posts[idx] = { ...this.posts[idx], ...updates };
    return this.posts[idx];
  },

  remove(id) {
    const idx = this.posts.findIndex(p => p.id === id);
    if (idx === -1) return false;
    this.posts.splice(idx, 1);
    return true;
  },

  getScheduled() {
    return this.posts.filter(p => p.status === 'scheduled' && p.scheduledAt);
  },

  getStats() {
    return {
      total: this.posts.length,
      scheduled: this.posts.filter(p => p.status === 'scheduled').length,
      published: this.posts.filter(p => p.status === 'published').length
    };
  }
};

// Mock AI captions for demo (replace with OpenAI API later)
const AI_CAPTIONS = [
  'Transforming ideas into reality, one step at a time. ✨ #CreateDaily #Inspiration',
  'Life is what happens when you\'re busy making other plans. Making every moment count! 🌟',
  'New day, new possibilities. Ready to crush some goals! 💪 #Motivation #Goals',
  'Sometimes you need to step outside, get some air, and remind yourself who you are. 🌿',
  'The best time to start was yesterday. The next best time is now. Let\'s go! 🚀'
];

function mockGenerateCaption() {
  return new Promise(resolve => {
    setTimeout(() => {
      const caption = AI_CAPTIONS[Math.floor(Math.random() * AI_CAPTIONS.length)];
      resolve(caption);
    }, 800 + Math.random() * 700);
  });
}
