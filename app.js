/**
 * ========================================================================
 *   GLOBAL CAMPUS HUB - STATE STORE & APPLICATION LOGIC
 * ========================================================================
 */

// --- Default Seed Data ---
const DEFAULT_POSTS = [
  {
    id: "post-1",
    title: "Complete Checklist for F-1 Visa Renewal & OPT Application",
    content: "Hey everyone! I just went through the STEM OPT extension application process and wanted to share my checklist to save you all some stress.\n\n1. Form I-983 (fully signed by your manager)\n2. New I-20 with OPT recommendation (must be within 60 days of application)\n3. Form I-765 (apply online, it's way faster!)\n4. Copy of your passport page and F-1 visa\n5. Most recent I-94 travel record\n6. Two US passport-style photos taken in the last 30 days.\n\nIf you have any questions about the Form I-765 online portal, feel free to ask below!",
    category: "Visas",
    authorName: "Sarah Jenkins",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100",
    authorEmail: "sarah.j@university.edu",
    date: "June 19, 2026",
    upvotes: 42,
    upvotedBy: ["demo@gch.edu"]
  },
  {
    id: "post-2",
    title: "Subletting Cozy 1BR Apartment Near North Campus (Fall 2026)",
    content: "I'm planning to do a study abroad semester in Germany this fall and need to sublet my 1-bedroom apartment. \n\n- Location: Oakwood Heights (5-min walk to North Campus Shuttle Stop)\n- Rent: $950/month (all utilities, high-speed Wi-Fi, and heating included)\n- Perks: Fully furnished, in-unit laundry, dishwasher, and access to the building's study lounge and gym.\n- Lease Period: August 20, 2026 – December 20, 2026.\n\nLooking for an international student who will keep the place clean. PM me for pictures and viewing details!",
    category: "Housing",
    authorName: "Yuki Tanaka",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
    authorEmail: "yuki.t@university.edu",
    date: "June 20, 2026",
    upvotes: 18,
    upvotedBy: []
  },
  {
    id: "post-3",
    title: "Forming Study Group for CS 301 (Intro to Algorithms)",
    content: "Hey programmers! CS 301 is notoriously tough, especially with the weekly coding labs. I'm forming a weekly study group to review lectures, bounce ideas off each other for homework (abiding by the honor code, of course), and prep for midterms.\n\n- When: Wednesdays at 6:00 PM\n- Where: Main Library, Group Study Room 402B\n- Target: Anyone taking CS 301 who wants to secure an A.\n\nDrop a comment if you are interested and I'll add you to our group chat!",
    category: "Academics",
    authorName: "Alex Kim",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100",
    authorEmail: "alex.k@university.edu",
    date: "June 21, 2026",
    upvotes: 9,
    upvotedBy: []
  },
  {
    id: "post-4",
    title: "International Student Welcome Mixer & Pizza Night!",
    content: "Welcome to campus! The Global Student Association (GSA) is hosting the annual Welcome Mixer this coming Friday. \n\nCome meet students from over 60 countries, play icebreaker games, and enjoy free local pizza and drinks. It's the absolute best way to make friends during your first week here.\n\n- Date: Friday, June 26, 2026\n- Time: 6:30 PM - 9:00 PM\n- Location: Student Union Grand Ballroom\n\nNo registration required, just bring your student ID card. See you all there!",
    category: "Social",
    authorName: "Global Student Association",
    authorAvatar: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=100",
    authorEmail: "gsa@university.edu",
    date: "June 18, 2026",
    upvotes: 61,
    upvotedBy: ["demo@gch.edu"]
  },
  {
    id: "post-5",
    title: "How to Secure Internships as an F-1 Student (CPT Process)",
    content: "Getting an internship in the US can feel like climbing a mountain due to work authorization barriers. Here is my strategy that helped me secure a software engineering role last summer:\n\n1. Target companies that sponsor H1B or have a history of hiring international students (check myvisajobs.com).\n2. Prepare your elevator pitch: explain that CPT requires NO sponsorship cost to the employer.\n3. Keep your GPA above 3.5; many recruiters use it as a filter.\n4. Apply early: Fall is peak recruitment season for summer internships.\n5. Align closely with your international office for CPT approval immediately after signing the offer letter.\n\nI'll be posting a detailed resume guide next week. Stay tuned!",
    category: "Careers",
    authorName: "Maria Gonzalez",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
    authorEmail: "maria.g@university.edu",
    date: "June 15, 2026",
    upvotes: 37,
    upvotedBy: []
  }
];

// --- State Class Definition ---
class AppStore {
  constructor() {
    this.posts = JSON.parse(localStorage.getItem('gch_posts')) || DEFAULT_POSTS;
    this.currentUser = JSON.parse(localStorage.getItem('gch_currentUser')) || null;
    this.favorites = JSON.parse(localStorage.getItem('gch_favorites')) || {}; // Map: userEmail -> array of postIds
  }

  savePosts() {
    localStorage.setItem('gch_posts', JSON.stringify(this.posts));
  }

  saveUser() {
    localStorage.setItem('gch_currentUser', JSON.stringify(this.currentUser));
  }

  saveFavorites() {
    localStorage.setItem('gch_favorites', JSON.stringify(this.favorites));
  }

  // Auth operations
  login(email, password) {
    // Simple mock authentication (accepts any email, saves user details)
    const name = email.split('@')[0];
    const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
    
    this.currentUser = {
      email: email,
      name: capitalizedName,
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${name}`,
      major: "International Relations",
      year: "Sophomore",
      country: "Global Citizen"
    };

    // Special fields for demo account
    if (email === 'demo@gch.edu') {
      this.currentUser.name = "Alex Mercer";
      this.currentUser.avatar = "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=100";
      this.currentUser.major = "Computer Science & Economics";
      this.currentUser.year = "Junior";
      this.currentUser.country = "Canada";
    }

    this.saveUser();
    
    // Seed favorites for user if not exists
    if (!this.favorites[email]) {
      this.favorites[email] = email === 'demo@gch.edu' ? ["post-1", "post-4"] : [];
      this.saveFavorites();
    }
  }

  logout() {
    this.currentUser = null;
    this.saveUser();
  }

  // Post operations
  createPost(title, category, content) {
    if (!this.currentUser) return false;
    
    const newPost = {
      id: `post-${Date.now()}`,
      title: title,
      content: content,
      category: category,
      authorName: this.currentUser.name,
      authorAvatar: this.currentUser.avatar,
      authorEmail: this.currentUser.email,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      upvotes: 0,
      upvotedBy: []
    };

    this.posts.unshift(newPost);
    this.savePosts();
    return true;
  }

  // Favorite toggle
  toggleFavorite(postId) {
    if (!this.currentUser) return false;
    const email = this.currentUser.email;
    
    if (!this.favorites[email]) {
      this.favorites[email] = [];
    }

    const index = this.favorites[email].indexOf(postId);
    if (index === -1) {
      this.favorites[email].push(postId);
    } else {
      this.favorites[email].splice(index, 1);
    }

    this.saveFavorites();
    return true;
  }

  isFavorited(postId) {
    if (!this.currentUser) return false;
    const email = this.currentUser.email;
    return this.favorites[email] && this.favorites[email].includes(postId);
  }

  // Upvote toggle
  toggleUpvote(postId) {
    if (!this.currentUser) return false;
    const email = this.currentUser.email;
    const post = this.posts.find(p => p.id === postId);
    
    if (!post) return false;

    if (!post.upvotedBy) post.upvotedBy = [];

    const index = post.upvotedBy.indexOf(email);
    if (index === -1) {
      post.upvotedBy.push(email);
      post.upvotes += 1;
    } else {
      post.upvotedBy.splice(index, 1);
      post.upvotes -= 1;
    }

    this.savePosts();
    return true;
  }

  isUpvoted(postId) {
    if (!this.currentUser) return false;
    const email = this.currentUser.email;
    const post = this.posts.find(p => p.id === postId);
    return post && post.upvotedBy && post.upvotedBy.includes(email);
  }

  getUserPostsCount(email) {
    return this.posts.filter(p => p.authorEmail === email).length;
  }

  getUserFavoritesCount(email) {
    return this.favorites[email] ? this.favorites[email].length : 0;
  }
}

// Instantiate Global Store
const store = new AppStore();

// --- Routing & View Controller ---
class Router {
  constructor() {
    this.container = document.getElementById('view-container');
    this.routes = {
      'home': this.showHome.bind(this),
      'login': this.showLogin.bind(this),
      'community': this.showCommunity.bind(this),
      'post': this.showPost.bind(this),
      'mypage': this.showMyPage.bind(this)
    };

    window.addEventListener('hashchange', () => this.route());
    document.addEventListener('click', (e) => this.handleGlobalClicks(e));
  }

  init() {
    this.route();
    this.setupUIHandlers();
  }

  route() {
    // Hide mobile drawer and backdrop on page change
    document.getElementById('mobile-drawer').classList.remove('open');
    document.getElementById('drawer-backdrop').classList.remove('show');
    
    const hashData = this.parseHash();
    const routeHandler = this.routes[hashData.page] || this.routes['home'];
    
    // Update navbar active states
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
    });
    const activeNav = document.getElementById(`nav-${hashData.page}`);
    if (activeNav) activeNav.classList.add('active');

    // Run router handler
    routeHandler(hashData.params);
    this.updateHeaderAuthUI();
  }

  parseHash() {
    const hash = window.location.hash.slice(1) || 'home';
    const [pagePath, queryStr] = hash.split('?');
    const page = pagePath.toLowerCase();
    
    const params = {};
    if (queryStr) {
      queryStr.split('&').forEach(param => {
        const [key, val] = param.split('=');
        params[decodeURIComponent(key)] = decodeURIComponent(val);
      });
    }

    return { page, params };
  }

  updateHeaderAuthUI() {
    const btnLoginHeader = document.getElementById('btn-login-header');
    const profileMenu = document.getElementById('profile-menu');
    const mobileDrawerAuth = document.getElementById('mobile-drawer-auth');

    if (store.currentUser) {
      // Logged in
      btnLoginHeader.style.display = 'none';
      profileMenu.style.display = 'block';
      
      document.getElementById('user-name-header').textContent = store.currentUser.name;
      document.getElementById('user-avatar').src = store.currentUser.avatar;

      // Mobile Drawer login state
      mobileDrawerAuth.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px; padding: 12px; margin-bottom: 12px;">
          <img src="${store.currentUser.avatar}" alt="Avatar" style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover;">
          <div>
            <strong style="color: var(--primary-navy); display: block; font-size: 0.95rem;">${store.currentUser.name}</strong>
            <span style="color: var(--text-muted); font-size: 0.8rem;">${store.currentUser.email}</span>
          </div>
        </div>
        <button class="btn btn-danger btn-sm btn-block logout-btn" id="btn-logout-drawer">
          <i class="fa-solid fa-right-from-bracket"></i> Logout
        </button>
      `;
      
      // Bind mobile logout
      document.getElementById('btn-logout-drawer').addEventListener('click', () => {
        store.logout();
        showToast("Logged out successfully", "info");
        window.location.hash = "#home";
      });

    } else {
      // Logged out
      btnLoginHeader.style.display = 'inline-flex';
      profileMenu.style.display = 'none';

      mobileDrawerAuth.innerHTML = `
        <a href="#login" class="btn btn-primary btn-block">
          <i class="fa-solid fa-right-to-bracket"></i> Login
        </a>
      `;
    }
  }

  setupUIHandlers() {
    // Mobile Drawer Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    const drawerCloseBtn = document.getElementById('drawer-close-btn');

    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.add('open');
      drawerBackdrop.classList.add('show');
    });

    const closeDrawer = () => {
      mobileDrawer.classList.remove('open');
      drawerBackdrop.classList.remove('show');
    };

    drawerCloseBtn.addEventListener('click', closeDrawer);
    drawerBackdrop.addEventListener('click', closeDrawer);
    
    // Close drawer on clicking links inside it
    document.querySelectorAll('.drawer-link').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });

    // Profile Dropdown Toggle (Desktop)
    const profileTriggerBtn = document.getElementById('profile-trigger-btn');
    const profileDropdown = document.getElementById('profile-menu');
    
    profileTriggerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      profileDropdown.classList.toggle('open');
    });

    document.addEventListener('click', () => {
      profileDropdown.classList.remove('open');
    });

    // Logout Button (Desktop)
    document.getElementById('btn-logout').addEventListener('click', () => {
      store.logout();
      showToast("Logged out successfully", "info");
      window.location.hash = "#home";
    });
  }

  handleGlobalClicks(e) {
    // Upvote Toggle Click Interceptor
    const upvoteBtn = e.target.closest('.btn-upvote');
    if (upvoteBtn) {
      e.preventDefault();
      if (!store.currentUser) {
        showToast("Please login to upvote posts", "error");
        window.location.hash = "#login";
        return;
      }
      const postId = upvoteBtn.dataset.id;
      store.toggleUpvote(postId);
      this.refreshCurrentView();
    }

    // Favorite Toggle Click Interceptor
    const favBtn = e.target.closest('.btn-favorite');
    if (favBtn) {
      e.preventDefault();
      if (!store.currentUser) {
        showToast("Please login to favorite posts", "error");
        window.location.hash = "#login";
        return;
      }
      const postId = favBtn.dataset.id;
      store.toggleFavorite(postId);
      const isFavNow = store.isFavorited(postId);
      showToast(isFavNow ? "Added to Favorites" : "Removed from Favorites", "success");
      this.refreshCurrentView();
    }
  }

  refreshCurrentView() {
    const hashData = this.parseHash();
    const routeHandler = this.routes[hashData.page] || this.routes['home'];
    routeHandler(hashData.params);
  }

  /* --- VIEW RENDERERS --- */

  // 1. HOME VIEW
  showHome() {
    this.container.innerHTML = `
      <div class="view-wrapper">
        <!-- Hero Section -->
        <section class="hero-section">
          <div class="hero-content">
            <span class="badge-tag"><i class="fa-solid fa-earth-americas"></i> Official Campus Portal</span>
            <h1 class="serif-title hero-title">Your Gateway to Global Campus Life</h1>
            <p class="hero-subtitle">
              Join a vibrant community of international students. Navigate visas, secure housing near campus, excel in your academics, and forge lifelong friendships.
            </p>
            <div class="hero-buttons">
              <a href="#community" class="btn btn-primary"><i class="fa-solid fa-users"></i> Explore Community</a>
              <a href="#login" class="btn btn-secondary" id="hero-join-btn">Get Started</a>
            </div>
          </div>
          <div class="hero-image-wrapper">
            <img class="hero-image" src="images/hero.png" alt="Students studying together on campus">
            <div class="hero-image-overlay"></div>
          </div>
        </section>

        <!-- Stats Bar -->
        <section class="stats-bar">
          <div class="stat-item">
            <span class="stat-number">120<span>+</span></span>
            <span class="stat-label">Countries Represented</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">3.2k<span>+</span></span>
            <span class="stat-label">Active Students</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">1.5k<span>+</span></span>
            <span class="stat-label">Verified Posts</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">100<span>%</span></span>
            <span class="stat-label">Student Managed</span>
          </div>
        </section>

        <!-- Features Grid -->
        <section class="features-section">
          <div class="section-header">
            <h2 class="serif-title">Everything You Need In One Place</h2>
            <p>Navigating life in a new country can be challenging. Global Campus Hub connects you with the resources to thrive.</p>
          </div>
          <div class="features-grid">
            <!-- Feature 1: Housing -->
            <div class="feature-card">
              <div class="feature-icon blue"><i class="fa-solid fa-house-chimney"></i></div>
              <h3>Off-Campus Housing</h3>
              <p>Find room sublets, review student apartments, and connect with potential roommates from your school.</p>
              <a href="#community?category=Housing" class="feature-link">Search Housing <i class="fa-solid fa-arrow-right"></i></a>
            </div>
            
            <!-- Feature 2: Visa Support -->
            <div class="feature-card">
              <div class="feature-icon gold"><i class="fa-solid fa-passport"></i></div>
              <h3>Visa & Work Guidance</h3>
              <p>Get community checklists on F-1 OPT applications, CPT guidelines, Social Security Numbers (SSN), and visa renewals.</p>
              <a href="#community?category=Visas" class="feature-link">Check Visa Tips <i class="fa-solid fa-arrow-right"></i></a>
            </div>

            <!-- Feature 3: Social Mixers -->
            <div class="feature-card">
              <div class="feature-icon teal"><i class="fa-solid fa-calendar-check"></i></div>
              <h3>Events & Community</h3>
              <p>Never miss a mixer, holiday gathering, or cultural celebration. Connect with campus student clubs and local trips.</p>
              <a href="#community?category=Social" class="feature-link">Join Events <i class="fa-solid fa-arrow-right"></i></a>
            </div>
          </div>
        </section>

        <!-- Call To Action -->
        <section class="cta-banner">
          <h2>Share Your Global Journey</h2>
          <p>Whether you've got questions about course registration or advice on local food, your voice matters in our community.</p>
          <div class="cta-buttons">
            <a href="#post" class="btn btn-secondary"><i class="fa-solid fa-pen-to-square"></i> Share an Update</a>
            <a href="#community" class="btn btn-outline" style="color: white; border-color: white;">Browse Discussions</a>
          </div>
        </section>
      </div>
    `;

    // Dynamic button behavior if user is logged in
    const joinBtn = document.getElementById('hero-join-btn');
    if (store.currentUser) {
      joinBtn.textContent = "My Profile";
      joinBtn.href = "#mypage";
    }
  }

  // 2. LOGIN VIEW
  showLogin() {
    this.container.innerHTML = `
      <div class="view-wrapper">
        <div class="login-container">
          <!-- Left side details -->
          <div class="login-info">
            <div class="login-info-header">
              <i class="fa-solid fa-graduation-cap"></i> Global Campus Hub
            </div>
            <div class="login-info-body">
              <h2>Join Your Global Peers Today</h2>
              <p>Log in to access school-specific student discussion feeds, save helpful housing checklists, and post questions to senior students.</p>
              
              <div class="testimonial-box">
                <p class="testimonial-text">"As a freshman from Brazil, finding housing was incredibly hard. Global Campus Hub connected me to Yuki, and I ended up subletting his place!"</p>
                <div class="testimonial-author">— Julia R., International Relations</div>
              </div>
            </div>
            <div style="font-size: 0.8rem; color: rgba(255, 255, 255, 0.5);">
              &copy; 2026 Global Campus Hub
            </div>
          </div>

          <!-- Right side login form -->
          <div class="login-form-wrapper">
            <h3>Welcome Back</h3>
            <p class="subtitle">Sign in to connect with international students</p>
            
            <form id="login-form">
              <div class="form-group">
                <label class="form-label" for="login-email">Campus Email</label>
                <div class="input-with-icon">
                  <input type="email" id="login-email" class="form-control" placeholder="student@university.edu" required>
                  <i class="fa-solid fa-envelope"></i>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="login-password">Password</label>
                <div class="input-with-icon">
                  <input type="password" id="login-password" class="form-control" placeholder="••••••••" required>
                  <i class="fa-solid fa-lock"></i>
                </div>
              </div>

              <div class="form-utility">
                <label class="checkbox-label">
                  <input type="checkbox" id="remember-me"> Remember me
                </label>
                <a href="#login" onclick="alert('Password reset link has been sent to your academic email.')">Forgot password?</a>
              </div>

              <button type="submit" class="btn btn-primary btn-block">
                <i class="fa-solid fa-right-to-bracket"></i> Sign In
              </button>
            </form>

            <div class="demo-account-tip">
              <strong>💡 Try our Demo Student Account:</strong>
              <div style="margin-bottom: 2px;">Email: <code>demo@gch.edu</code></div>
              <div>Password: <code>demo123</code></div>
              <span id="fill-demo-btn">Click here to auto-fill</span>
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind form submission
    const form = document.getElementById('login-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const pass = document.getElementById('login-password').value;

      if (!email.includes('@')) {
        showToast("Please enter a valid email address", "error");
        return;
      }
      if (pass.length < 4) {
        showToast("Password must be at least 4 characters", "error");
        return;
      }

      store.login(email, pass);
      showToast(`Welcome back, ${store.currentUser.name}!`, "success");
      
      // Redirect to community page
      window.location.hash = "#community";
    });

    // Auto-fill demo account link
    document.getElementById('fill-demo-btn').addEventListener('click', () => {
      document.getElementById('login-email').value = "demo@gch.edu";
      document.getElementById('login-password').value = "demo123";
      showToast("Demo credentials filled!", "info");
    });
  }

  // 3. COMMUNITY VIEW
  showCommunity(params) {
    const selectedCategory = params && params.category ? params.category : 'All';
    const searchQuery = params && params.search ? params.search : '';

    // Filter Posts
    let filteredPosts = store.posts;
    if (selectedCategory !== 'All') {
      filteredPosts = filteredPosts.filter(p => p.category === selectedCategory);
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      filteredPosts = filteredPosts.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.content.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q)
      );
    }

    // Category configurations for counts
    const categories = ['All', 'Visas', 'Housing', 'Academics', 'Social', 'Careers', 'General'];

    const sidebarFiltersHTML = categories.map(cat => {
      // Calculate count
      let count = 0;
      if (cat === 'All') {
        count = store.posts.length;
      } else {
        count = store.posts.filter(p => p.category === cat).length;
      }
      
      const isActive = cat === selectedCategory ? 'active' : '';
      return `
        <li>
          <button class="category-filter-btn ${isActive}" data-category="${cat}">
            <span>${cat}</span>
            <span class="filter-badge">${count}</span>
          </button>
        </li>
      `;
    }).join('');

    // Render post list items
    let feedHTML = '';
    if (filteredPosts.length === 0) {
      feedHTML = `
        <div class="empty-feed-card">
          <div class="empty-feed-icon"><i class="fa-regular fa-folder-open"></i></div>
          <h3>No posts found</h3>
          <p>No results match your current category or search criteria. Try broadening your terms or starting a new discussion.</p>
          <a href="#post" class="btn btn-primary btn-sm" style="margin-top: 16px;">
            <i class="fa-solid fa-pen-to-square"></i> Ask a Question
          </a>
        </div>
      `;
    } else {
      feedHTML = filteredPosts.map(post => {
        const isUpvoted = store.isUpvoted(post.id) ? 'upvoted' : '';
        const isFav = store.isFavorited(post.id) ? 'favorited' : '';
        const catClass = `tag-${post.category ? post.category.toLowerCase() : 'general'}`;
        
        return `
          <article class="post-card" id="card-${post.id}">
            <div class="post-card-header">
              <div class="post-author-info">
                <img class="post-author-avatar" src="${post.authorAvatar || 'https://api.dicebear.com/7.x/adventurer/svg?seed=GCH'}" alt="${post.authorName}">
                <div>
                  <span class="post-author-name">${post.authorName}</span>
                  <span class="post-date">${post.date}</span>
                </div>
              </div>
              <div class="post-meta-tags">
                <span class="category-tag ${catClass}">${post.category || 'General'}</span>
              </div>
            </div>
            
            <h3 class="post-card-title">${post.title}</h3>
            <div class="post-card-content">${post.content}</div>
            
            <div class="post-card-actions">
              <button class="post-action-btn btn-upvote ${isUpvoted}" data-id="${post.id}" title="Upvote this post">
                <i class="fa-regular fa-circle-up" style="font-size: 1.15rem;"></i>
                <span>${post.upvotes}</span> Upvotes
              </button>
              
              <button class="post-action-btn btn-favorite ${isFav}" data-id="${post.id}" title="Bookmark/Favorite this post">
                <i class="fa-regular fa-bookmark" style="font-size: 1.05rem;"></i>
                <span>Favorite</span>
              </button>
            </div>
          </article>
        `;
      }).join('');
    }

    this.container.innerHTML = `
      <div class="view-wrapper">
        <div class="community-layout">
          <!-- Sidebar Filters -->
          <aside class="filter-sidebar">
            <h3 class="sidebar-title"><i class="fa-solid fa-filter"></i> Categories</h3>
            <ul class="category-filter-list">
              ${sidebarFiltersHTML}
            </ul>
          </aside>

          <!-- Main Feed Column -->
          <section class="community-feed">
            <!-- Search Container -->
            <div class="search-container">
              <div class="search-input-wrapper">
                <input type="text" id="search-box" class="search-input" placeholder="Search topics, questions, or roommates..." value="${searchQuery}">
                <i class="fa-solid fa-magnifying-glass"></i>
              </div>
              <button id="search-btn" class="btn btn-primary">Search</button>
            </div>

            <!-- Feed Info Bar -->
            <div class="feed-header-bar">
              <div class="feed-title-info">
                Showing <strong>${filteredPosts.length}</strong> post${filteredPosts.length === 1 ? '' : 's'} in <strong>${selectedCategory}</strong>
              </div>
              <a href="#post" class="btn btn-primary btn-sm">
                <i class="fa-solid fa-plus"></i> New Post
              </a>
            </div>

            <!-- Post List -->
            <div class="posts-list-wrapper">
              ${feedHTML}
            </div>
          </section>
        </div>
      </div>
    `;

    // Bind sidebar categories click
    document.querySelectorAll('.category-filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const cat = e.currentTarget.dataset.category;
        this.updateQueryParams({ category: cat });
      });
    });

    // Bind Search Action
    const doSearch = () => {
      const q = document.getElementById('search-box').value;
      this.updateQueryParams({ search: q });
    };

    document.getElementById('search-btn').addEventListener('click', doSearch);
    document.getElementById('search-box').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') doSearch();
    });
  }

  updateQueryParams(newParams) {
    const hashData = this.parseHash();
    const currentParams = hashData.params;
    
    // Merge params
    const merged = { ...currentParams, ...newParams };
    
    // Clean up empty params
    Object.keys(merged).forEach(k => {
      if (!merged[k]) delete merged[k];
    });

    // Build URL query string
    const pairs = [];
    Object.keys(merged).forEach(k => {
      pairs.push(`${encodeURIComponent(k)}=${encodeURIComponent(merged[k])}`);
    });

    const queryString = pairs.length > 0 ? `?${pairs.join('&')}` : '';
    window.location.hash = `#${hashData.page}${queryString}`;
  }

  // 4. POST VIEW (SHARE POST)
  showPost() {
    // Auth Guard
    if (!store.currentUser) {
      showToast("Authentication required. Please log in to post.", "error");
      window.location.hash = "#login";
      return;
    }

    this.container.innerHTML = `
      <div class="view-wrapper">
        <div class="post-creation-container">
          <div class="post-creation-card">
            <div class="post-creation-header">
              <h2 class="serif-title">Create a Campus Post</h2>
              <p>Share local housing options, OPT milestones, campus clubs, or ask questions to the community.</p>
            </div>

            <form id="create-post-form">
              <div class="form-group" style="margin-bottom: 24px;">
                <label class="form-label" style="font-weight: 700;">Select Category</label>
                <div class="category-select-grid" id="category-picker">
                  <button type="button" class="category-option-btn selected" data-cat="General">
                    <i class="fa-solid fa-graduation-cap" style="color: var(--text-muted);"></i>
                    General
                  </button>
                  <button type="button" class="category-option-btn" data-cat="Visas">
                    <i class="fa-solid fa-passport" style="color: var(--accent-gold);"></i>
                    Visas
                  </button>
                  <button type="button" class="category-option-btn" data-cat="Housing">
                    <i class="fa-solid fa-house-chimney" style="color: var(--accent-teal);"></i>
                    Housing
                  </button>
                  <button type="button" class="category-option-btn" data-cat="Academics">
                    <i class="fa-solid fa-book" style="color: #6d28d9;"></i>
                    Academics
                  </button>
                  <button type="button" class="category-option-btn" data-cat="Social">
                    <i class="fa-solid fa-calendar-days" style="color: #0369a1;"></i>
                    Social
                  </button>
                  <button type="button" class="category-option-btn" data-cat="Careers">
                    <i class="fa-solid fa-briefcase" style="color: var(--accent-crimson);"></i>
                    Careers
                  </button>
                </div>
                <input type="hidden" id="post-category-val" value="General">
              </div>

              <div class="form-group" style="margin-bottom: 24px;">
                <label class="form-label" for="post-title" style="font-weight: 700;">Title</label>
                <input type="text" id="post-title" class="form-control" style="padding-left: 16px;" placeholder="e.g. Subletting room in Oakwood / Questions about J-1 DS-2019 renewal" required>
              </div>

              <div class="form-group" style="margin-bottom: 24px;">
                <label class="form-label" for="post-content" style="font-weight: 700;">Content</label>
                <textarea id="post-content" class="form-control" style="padding: 16px; min-height: 220px; resize: vertical;" placeholder="Provide detailed information here. Add links, contact methods, deadlines, or pricing if applicable." required></textarea>
              </div>

              <div class="form-actions-bar">
                <a href="#community" class="btn btn-secondary">Cancel</a>
                <button type="submit" class="btn btn-primary">
                  <i class="fa-solid fa-paper-plane"></i> Publish Post
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;

    // Category button selection logic
    const pickerBtns = document.querySelectorAll('.category-option-btn');
    const inputVal = document.getElementById('post-category-val');
    
    pickerBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        pickerBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        inputVal.value = btn.dataset.cat;
      });
    });

    // Handle Form Submit
    const postForm = document.getElementById('create-post-form');
    postForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('post-title').value.trim();
      const content = document.getElementById('post-content').value.trim();
      const category = inputVal.value;

      if (title.length < 5) {
        showToast("Title must be at least 5 characters long", "error");
        return;
      }
      if (content.length < 10) {
        showToast("Post content is too short (min 10 characters)", "error");
        return;
      }

      const success = store.createPost(title, category, content);
      if (success) {
        showToast("Your post has been published successfully!", "success");
        window.location.hash = "#community";
      } else {
        showToast("Error creating post. Please try logging in again.", "error");
      }
    });
  }

  // 5. MY PAGE VIEW
  showMyPage(params) {
    // Auth Guard
    if (!store.currentUser) {
      showToast("Authentication required. Please log in to view My Page.", "error");
      window.location.hash = "#login";
      return;
    }

    const email = store.currentUser.email;
    const activeTab = params && params.tab ? params.tab : 'posts'; // 'posts' or 'favorites'

    // Gather data
    const myPosts = store.posts.filter(p => p.authorEmail === email);
    
    const favIds = store.favorites[email] || [];
    const myFavs = store.posts.filter(p => favIds.includes(p.id));

    // Render Profile Banner & Tab Headers
    const postsCount = myPosts.length;
    const favsCount = myFavs.length;

    const postsTabActive = activeTab === 'posts' ? 'active' : '';
    const favsTabActive = activeTab === 'favorites' ? 'active' : '';

    let contentHTML = '';
    if (activeTab === 'posts') {
      if (postsCount === 0) {
        contentHTML = `
          <div class="empty-feed-card">
            <div class="empty-feed-icon"><i class="fa-solid fa-feather-pointed"></i></div>
            <h3>You haven't written any posts yet</h3>
            <p>Share visa checklists, roommates finder notices, or class groups with your peers.</p>
            <a href="#post" class="btn btn-primary btn-sm" style="margin-top: 16px;">
              <i class="fa-solid fa-pencil"></i> Write Your First Post
            </a>
          </div>
        `;
      } else {
        contentHTML = myPosts.map(post => this.buildMyPagePostCard(post)).join('');
      }
    } else { // favorites tab
      if (favsCount === 0) {
        contentHTML = `
          <div class="empty-feed-card">
            <div class="empty-feed-icon"><i class="fa-regular fa-bookmark"></i></div>
            <h3>Your favorites shelf is empty</h3>
            <p>Save important immigration updates, apartment sublet details, or mixing schedules by clicking "Favorite" on community posts.</p>
            <a href="#community" class="btn btn-primary btn-sm" style="margin-top: 16px;">
              Browse Community Feed
            </a>
          </div>
        `;
      } else {
        contentHTML = myFavs.map(post => this.buildMyPagePostCard(post)).join('');
      }
    }

    this.container.innerHTML = `
      <div class="view-wrapper">
        <!-- Profile Info Hero -->
        <section class="profile-hero">
          <div class="profile-hero-avatar-wrapper">
            <img class="profile-large-avatar" src="${store.currentUser.avatar}" alt="Avatar">
            <span class="profile-badge"><i class="fa-solid fa-star"></i></span>
          </div>
          <div class="profile-details">
            <h2>${store.currentUser.name}</h2>
            <div class="profile-meta-info">
              <span><i class="fa-solid fa-graduation-cap"></i> Major: <strong>${store.currentUser.major}</strong></span>
              <span><i class="fa-solid fa-calendar-days"></i> Year: <strong>${store.currentUser.year}</strong></span>
              <span><i class="fa-solid fa-earth-americas"></i> Origin: <strong>${store.currentUser.country}</strong></span>
              <span><i class="fa-solid fa-envelope"></i> Email: <strong>${store.currentUser.email}</strong></span>
            </div>
          </div>
        </section>

        <!-- Profile Tabs -->
        <div class="profile-tabs">
          <button class="profile-tab-btn ${postsTabActive}" id="tab-btn-posts">
            My Posts <span class="tab-count">${postsCount}</span>
          </button>
          <button class="profile-tab-btn ${favsTabActive}" id="tab-btn-favs">
            Favorite Posts <span class="tab-count">${favsCount}</span>
          </button>
        </div>

        <!-- Tab Content Target -->
        <div class="profile-tabs-content">
          ${contentHTML}
        </div>
      </div>
    `;

    // Bind tab clicks
    document.getElementById('tab-btn-posts').addEventListener('click', () => {
      this.updateQueryParams({ tab: 'posts' });
    });
    
    document.getElementById('tab-btn-favs').addEventListener('click', () => {
      this.updateQueryParams({ tab: 'favorites' });
    });
  }

  buildMyPagePostCard(post) {
    const isUpvoted = store.isUpvoted(post.id) ? 'upvoted' : '';
    const isFav = store.isFavorited(post.id) ? 'favorited' : '';
    const catClass = `tag-${post.category ? post.category.toLowerCase() : 'general'}`;
    
    return `
      <article class="post-card" id="card-${post.id}">
        <div class="post-card-header">
          <div class="post-author-info">
            <img class="post-author-avatar" src="${post.authorAvatar}" alt="${post.authorName}">
            <div>
              <span class="post-author-name">${post.authorName}</span>
              <span class="post-date">${post.date}</span>
            </div>
          </div>
          <div class="post-meta-tags">
            <span class="category-tag ${catClass}">${post.category || 'General'}</span>
          </div>
        </div>
        
        <h3 class="post-card-title">${post.title}</h3>
        <div class="post-card-content">${post.content}</div>
        
        <div class="post-card-actions">
          <button class="post-action-btn btn-upvote ${isUpvoted}" data-id="${post.id}">
            <i class="fa-regular fa-circle-up" style="font-size: 1.15rem;"></i>
            <span>${post.upvotes}</span> Upvotes
          </button>
          
          <button class="post-action-btn btn-favorite ${isFav}" data-id="${post.id}">
            <i class="fa-regular fa-bookmark" style="font-size: 1.05rem;"></i>
            <span>Favorite</span>
          </button>
        </div>
      </article>
    `;
  }
}

// --- Dynamic Notification Toast System ---
function showToast(message, type = "success") {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  // Icon matching type
  let icon = '<i class="fa-solid fa-circle-check" style="color: var(--accent-teal);"></i>';
  if (type === "error") {
    icon = '<i class="fa-solid fa-triangle-exclamation" style="color: var(--accent-crimson);"></i>';
  } else if (type === "info") {
    icon = '<i class="fa-solid fa-circle-info" style="color: var(--accent-gold);"></i>';
  }

  toast.innerHTML = `
    ${icon}
    <span class="toast-message">${message}</span>
  `;

  container.appendChild(toast);

  // Auto remove toast
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(50px)';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}

// Initialize application on load
const router = new Router();
document.addEventListener('DOMContentLoaded', () => {
  router.init();
});
