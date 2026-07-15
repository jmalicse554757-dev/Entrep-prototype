let currentUser = null;
let currentRole = 'provider';

const mockProviders = [
  {
    id: 1,
    name: "Maria Santos",
    role: "Graphic Designer",
    skills: ["Logo Design", "UI/UX", "Branding"],
    rating: 4.9,
    jobs: 28,
    price: "₱600/hour",
    avatar: "M"
  },
  {
    id: 2,
    name: "Juan Dela Cruz",
    role: "IT Support Specialist",
    skills: ["PHP", "MySQL", "Laravel"],
    rating: 4.8,
    jobs: 15,
    price: "₱500/hour",
    avatar: "J"
  },
  {
    id: 3,
    name: "Sarah Johnson",
    role: "Video Editor",
    skills: ["Adobe Premiere", "Motion Graphics", "Color Grading"],
    rating: 4.7,
    jobs: 22,
    price: "₱550/hour",
    avatar: "S"
  },
  {
    id: 4,
    name: "Alex Chen",
    role: "Web Developer",
    skills: ["React", "JavaScript", "HTML/CSS"],
    rating: 4.9,
    jobs: 31,
    price: "₱700/hour",
    avatar: "A"
  }
];

const mockJobs = [
  {
    id: 1,
    title: "Need Website Redesign",
    description: "Looking for someone to redesign our company website. Should be modern and mobile-friendly.",
    category: "Web Development",
    budget: "₱15,000",
    applicants: 3
  },
  {
    id: 2,
    title: "Logo Design for Startup",
    description: "We need a unique logo for our tech startup. Should be modern and versatile.",
    category: "Graphic Design",
    budget: "₱5,000",
    applicants: 7
  },
  {
    id: 3,
    title: "Video Editing for YouTube",
    description: "Edit 10 videos for our YouTube channel. Fast turnaround needed.",
    category: "Video Editing",
    budget: "₱8,000",
    applicants: 2
  }
];

function selectRole(role, element) {
  currentRole = role;
  document.querySelectorAll('.role-option').forEach(el => el.classList.remove('selected'));
  element.classList.add('selected');
}

function login() {
  const name = document.getElementById('fullName').value;
  const email = document.getElementById('email').value;
  
  if (!name || !email) {
    alert('Please fill all fields');
    return;
  }

  currentUser = {
    name: name,
    email: email,
    role: currentRole,
    avatar: name[0].toUpperCase()
  };

  document.getElementById('userBadge').textContent = `${currentRole === 'provider' ? '🎯' : '🔍'} ${name}`;
  document.getElementById('logoutBtn').style.display = 'inline-block';
  
  document.getElementById('loginPage').classList.remove('active');
  document.getElementById('dashboardPage').classList.add('active');
  
  updateDashboard();
  renderProviders();
  renderJobs();
}

function logout() {
  currentUser = null;
  document.getElementById('userBadge').textContent = 'Not logged in';
  document.getElementById('logoutBtn').style.display = 'none';
  document.getElementById('dashboardPage').classList.remove('active');
  document.getElementById('loginPage').classList.add('active');
}

function updateDashboard() {
  const title = currentRole === 'provider' ? 
    'Your Service Provider Dashboard' : 
    'Your Client Dashboard';
  const subtitle = currentRole === 'provider' ?
    'Manage your services and find jobs' :
    'Post jobs and find the best service providers';
  
  document.getElementById('dashboardTitle').textContent = title;
  document.getElementById('dashboardSubtitle').textContent = subtitle;
  document.getElementById('profileName').textContent = currentUser.name;
  document.getElementById('profileRole').textContent = currentRole === 'provider' ? 'Service Provider' : 'Client';
  document.getElementById('userAvatar').textContent = currentUser.avatar;
  
  if (currentRole === 'provider') {
    document.getElementById('userSkills').innerHTML = `
      <div class="badge">Web Development</div>
      <div class="badge">JavaScript</div>
      <div class="badge">Responsive Design</div>
    `;
    document.getElementById('postTitle').textContent = 'Post Your Service';
  } else {
    document.getElementById('userSkills').innerHTML = '';
    document.getElementById('postTitle').textContent = 'Post a Job';
  }
}

function renderProviders() {
  const grid = document.getElementById('providersGrid');
  grid.innerHTML = mockProviders.map(provider => `
    <div class="card">
      <div class="card-header">
        <div class="card-avatar">${provider.avatar}</div>
        <div>
          <div class="card-title">${provider.name}</div>
          <div class="card-subtitle">${provider.role}</div>
        </div>
      </div>
      <div class="rating">⭐ ${provider.rating} (${provider.jobs} jobs)</div>
      <div style="margin-bottom: 12px;">
        ${provider.skills.map(s => `<div class="badge">${s}</div>`).join('')}
      </div>
      <div class="price">${provider.price}</div>
      <div class="btn-group">
        <button class="btn-apply" onclick="applyProvider('${provider.name}')">Apply</button>
        <button class="btn-message" onclick="messageProvider('${provider.name}')">Message</button>
      </div>
    </div>
  `).join('');
}

function renderJobs() {
  const grid = document.getElementById('jobsGrid');
  grid.innerHTML = mockJobs.map(job => `
    <div class="card">
      <div class="card-title">${job.title}</div>
      <div style="color: #999; font-size: 12px; margin-bottom: 12px;">${job.category}</div>
      <div class="card-description">${job.description}</div>
      <div class="price" style="margin-bottom: 12px;">${job.budget}</div>
      <div style="color: #666; font-size: 13px; margin-bottom: 16px;">👥 ${job.applicants} people applied</div>
      <button class="btn-apply" style="width: 100%;" onclick="applyJob('${job.title}')">Apply Now</button>
    </div>
  `).join('');
}

function applyProvider(name) {
  alert('✓ You applied to ' + name);
}

function messageProvider(name) {
  alert('💬 Opening message with ' + name);
}

function applyJob(title) {
  alert('✓ You applied to: ' + title);
}

function switchTab(tab) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('#browseTab, #messagesTab, #reviewsTab, #profileTab, #postTab').forEach(t => t.style.display = 'none');
  
  event.target.classList.add('active');
  
  if (tab === 'browse') document.getElementById('browseTab').style.display = 'block';
  else if (tab === 'messages') document.getElementById('messagesTab').style.display = 'block';
  else if (tab === 'reviews') document.getElementById('reviewsTab').style.display = 'block';
  else if (tab === 'profile') document.getElementById('profileTab').style.display = 'block';
  else if (tab === 'post') document.getElementById('postTab').style.display = 'block';
}

function search() {
  const query = document.getElementById('searchInput').value;
  alert('Searching for: ' + (query || 'all services'));
}

function submitPost() {
  const title = document.getElementById('postTitle2').value;
  if (!title) {
    alert('Please fill in the title');
    return;
  }
  
  document.getElementById('successMsg').classList.add('show');
  setTimeout(() => {
    document.getElementById('postTitle2').value = '';
    document.getElementById('postDesc').value = '';
    document.getElementById('postBudget').value = '';
    document.getElementById('successMsg').classList.remove('show');
  }, 2000);
}

// MESSAGING FUNCTIONS
function openChat(name) {
  const avatars = {
    'Maria Santos': 'M',
    'Juan Dela Cruz': 'J',
    'Sarah Johnson': 'S',
    'Alex Chen': 'A'
  };
  
  document.getElementById('chatName').textContent = name;
  document.getElementById('chatAvatar').textContent = avatars[name] || 'U';
  
  document.querySelectorAll('.message-list-item').forEach(item => {
    item.classList.remove('active');
  });
  event.target.closest('.message-list-item').classList.add('active');
}

function sendMessage() {
  const messageInput = document.getElementById('messageInput');
  const message = messageInput.value;
  
  if (!message.trim()) return;
  
  const chatMessages = document.getElementById('chatMessages');
  const newMessage = document.createElement('div');
  newMessage.style.display = 'flex';
  newMessage.style.justifyContent = 'flex-end';
  newMessage.style.marginBottom = '12px';
  newMessage.innerHTML = `
    <div style="background: #FFB81C; color: #1a3b5c; padding: 10px 12px; border-radius: 8px; max-width: 70%; font-size: 13px;">
      ${message}
    </div>
  `;
  
  chatMessages.appendChild(newMessage);
  messageInput.value = '';
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// REVIEWS FUNCTIONS
let currentRating = 0;

function setRating(rating) {
  currentRating = rating;
  const stars = document.querySelectorAll('.star-rating');
  stars.forEach((star, index) => {
    if (index < rating) {
      star.textContent = '★';
      star.classList.add('active');
    } else {
      star.textContent = '☆';
      star.classList.remove('active');
    }
  });
}

function submitReview() {
  if (currentRating === 0) {
    alert('Please select a rating');
    return;
  }
  
  alert(`✓ Review submitted with ${currentRating} stars!`);
  currentRating = 0;
  document.querySelectorAll('.star-rating').forEach(star => {
    star.textContent = '☆';
    star.classList.remove('active');
  });
}