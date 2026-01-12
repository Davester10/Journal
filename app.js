// // Authentication Module
// document.addEventListener('DOMContentLoaded', function() {
//     const authModal = document.getElementById('authModal');
//     const appContainer = document.getElementById('appContainer');
//     const authForm = document.getElementById('authForm');
//     const toggleAuth = document.getElementById('toggleAuth');
//     const logoutBtn = document.getElementById('logoutBtn');
//     const userGreeting = document.getElementById('userGreeting');
    
//     let isLoginMode = true;
    
//     function checkAuth() {
//         const currentUser = localStorage.getItem('currentUser');
//         if (currentUser) {
//             showApp(currentUser);
//         } else {
//             showAuth();
//         }
//     }
    
//     function showAuth() {
//         authModal.classList.remove('hidden');
//         appContainer.classList.add('hidden');
//     }
    
//     function showApp(username) {
//         authModal.classList.add('hidden');
//         appContainer.classList.remove('hidden');
//         userGreeting.textContent = `Welcome back, ${username}`;
//     }
    
//     toggleAuth.addEventListener('click', function() {
//         isLoginMode = !isLoginMode;
//         const formTitle = document.querySelector('#authModal h2');
//         const submitBtn = document.querySelector('#authForm button[type="submit"]');
        
//         if (isLoginMode) {
//             formTitle.textContent = 'Welcome to Your Journal';
//             submitBtn.textContent = 'Sign In';
//             toggleAuth.textContent = "Don't have an account? Register";
//         } else {
//             formTitle.textContent = 'Create Your Account';
//             submitBtn.textContent = 'Register';
//             toggleAuth.textContent = 'Already have an account? Sign In';
//         }
//     });
    
//     authForm.addEventListener('submit', function(e) {
//         e.preventDefault();
//         const username = document.getElementById('username').value.trim();
//         const password = document.getElementById('password').value.trim();
        
//         if (!username || !password) {
//             alert('Please fill in all fields');
//             return;
//         }
        
//         if (isLoginMode) {
//             const users = JSON.parse(localStorage.getItem('journalUsers') || '{}');
//             if (users[username] && users[username] === password) {
//                 localStorage.setItem('currentUser', username);
//                 showApp(username);
//             } else {
//                 alert('Invalid username or password');
//         }
//     } else {
//         const users = JSON.parse(localStorage.getItem('journalUsers') || '{}');
//         if (users[username]) {
//             alert('Username already exists');
//             return;
//         }
//         users[username] = password;
//         localStorage.setItem('journalUsers', JSON.stringify(users));
//         localStorage.setItem('currentUser', username);
//         showApp(username);
//     }
// });

// logoutBtn.addEventListener('click', function() {
//     localStorage.removeItem('currentUser');
//     showAuth();
//     document.getElementById('username').value = '';
//     document.getElementById('password').value = '';
// });

// checkAuth();
// });


// // Entry Management Module
// document.addEventListener('DOMContentLoaded', function() {
// const newEntryBtn = document.getElementById('newEntryBtn');
// const viewAllBtn = document.getElementById('viewAllBtn');
// const entryForm = document.getElementById('entryForm');
// const entriesGrid = document.getElementById('entriesGrid');
// const emptyState = document.getElementById('emptyState');
// const entryDetail = document.getElementById('entryDetail');
// const diaryForm = document.getElementById('diaryForm');
// const cancelBtn = document.getElementById('cancelBtn');
// const createFirstEntry = document.getElementById('createFirstEntry');
// const backToGrid = document.getElementById('backToGrid');
// const editEntry = document.getElementById('editEntry');
// const deleteEntry = document.getElementById('deleteEntry');
// const searchInput = document.getElementById('searchInput');
// const dateFilter = document.getElementById('dateFilter');



// let currentEditId = null;
// let currentViewId = null;

// function getCurrentUser() {
//     return localStorage.getItem('currentUser');
// }

// function getUserEntries() {
//     const user = getCurrentUser();
//     return JSON.parse(localStorage.getItem(`entries_${user}`) || '[]');
// }

// function saveUserEntries(entries) {
//     const user = getCurrentUser();
//     try {
//         localStorage.setItem(`entries_${user}`, JSON.stringify(entries));
//     } catch (err) {
//         if (err && (err.name === 'QuotaExceededError' || err.code === 22 || err.number === -2147024882)) {
//             alert('Saving failed: localStorage quota exceeded. Media files might be too large. Try smaller files or clear space.');
//         } else {
//             console.error('Failed to save entries', err);
//             alert('Failed to save entries. See console for details.');
//         }
//     }
// }

// function showEntryForm(editId = null) {
//     entryForm.classList.remove('hidden');
//     entriesGrid.classList.add('hidden');
//     emptyState.classList.add('hidden');
//     entryDetail.classList.add('hidden');
    
//     currentEditId = editId;
//     const formTitle = document.getElementById('formTitle');
//     const entryDateTime = document.getElementById('entryDateTime');
    
//     if (editId) {
//         formTitle.textContent = 'Edit Entry';
//         const entries = getUserEntries();
//         const entry = entries.find(e => e.id === editId);
//         if (entry) {
//             document.getElementById('entryContent').value = entry.content;
//             entryDateTime.textContent = new Date(entry.date).toLocaleString();
//             loadMediaPreviews(entry);
//         }
//     } else {
//         formTitle.textContent = 'Create New Entry';
//         entryDateTime.textContent = new Date().toLocaleString();
//         clearForm();
//     }
// }

// function showEntriesGrid() {
//     entryForm.classList.add('hidden');
//     entryDetail.classList.add('hidden');
    
//     const entries = getUserEntries();
//     if (entries.length === 0) {
//         entriesGrid.classList.add('hidden');
//         emptyState.classList.remove('hidden');
//     } else {
//         entriesGrid.classList.remove('hidden');
//         emptyState.classList.add('hidden');
//         renderEntries(entries);
//     }
// }

// function renderEntries(entries) {
//     const filteredEntries = filterEntries(entries);
//     entriesGrid.innerHTML = '';
    
//     filteredEntries.forEach(entry => {
//         const card = createEntryCard(entry);
//         entriesGrid.appendChild(card);
//     });
// }

// function filterEntries(entries) {
//     const searchTerm = searchInput.value.toLowerCase();
//     const dateFilterValue = dateFilter.value;
    
//     let filtered = entries.filter(entry => 
//         entry.content.toLowerCase().includes(searchTerm)
//     );
    
//     if (dateFilterValue !== 'all') {
//         const now = new Date();
//         const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        
//         filtered = filtered.filter(entry => {
//             const entryDate = new Date(entry.date);
            
//             switch (dateFilterValue) {
//                 case 'today':
//                     return entryDate >= today;
//                 case 'week':
//                     const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
//                     return entryDate >= weekAgo;
//                 case 'month':
//                     return entryDate.getMonth() === now.getMonth() && 
//                            entryDate.getFullYear() === now.getFullYear();
//                 case 'year':
//                     return entryDate.getFullYear() === now.getFullYear();
//                 default:
//                     return true;
//             }
//         });
//     }
    
//     return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
// }

// function createEntryCard(entry) {
//     const card = document.createElement('div');
//     card.className = 'diary-card';
    
//     const preview = entry.content.length > 100 ? 
//         entry.content.substring(0, 100) + '...' : entry.content;
    
//     const mediaCount = (entry.images?.length || 0) + 
//                      (entry.voice ? 1 : 0) + 
//                      (entry.video ? 1 : 0);
    
//     card.innerHTML = `
//         <div class="card-header">
//             <div class="card-date">
//                 ${new Date(entry.date).toLocaleDateString()}
//             </div>
//             <div class="card-actions">
//                 <button class="edit-btn icon-button icon-button-primary">
//                     <i class="ri-edit-line"></i>
//                 </button>
//                 <button class="delete-btn icon-button icon-button-danger">
//                     <i class="ri-delete-bin-line"></i>
//                 </button>
//             </div>
//         </div>
        
//         <p class="card-content">${preview}</p>
        
//         ${mediaCount > 0 ? `
//             <div class="card-media-info">
//                 <i class="ri-attachment-line"></i>
//                 ${mediaCount} media file${mediaCount > 1 ? 's' : ''}
//             </div>
//         ` : ''}
//     `;
    
//     card.addEventListener('click', (e) => {
//         if (!e.target.closest('.edit-btn') && !e.target.closest('.delete-btn')) {
//             showEntryDetail(entry.id);
//         }
//     });
    
//     card.querySelector('.edit-btn').addEventListener('click', (e) => {
//         e.stopPropagation();
//         showEntryForm(entry.id);
//     });
    
//     card.querySelector('.delete-btn').addEventListener('click', (e) => {
//         e.stopPropagation();
//         if (confirm('Are you sure you want to delete this entry?')) {
//             deleteEntryById(entry.id);
//         }
//     });
    
//     return card;
// }

// function showEntryDetail(entryId) {
//     currentViewId = entryId;
//     const entries = getUserEntries();
//     const entry = entries.find(e => e.id === entryId);
    
//     if (!entry) return;
    
//     entryForm.classList.add('hidden');
//     entriesGrid.classList.add('hidden');
//     emptyState.classList.add('hidden');
//     entryDetail.classList.remove('hidden');
    
//     const content = document.getElementById('entryDetailContent');
//     content.innerHTML = `
//         <div class="detail-section">
//             <div class="detail-date">
//                 ${new Date(entry.date).toLocaleString()}
//             </div>
//             <div class="detail-content">
//                 ${entry.content}
//             </div>
//         </div>
        
//         ${entry.images && entry.images.length > 0 ? `
//             <div class="detail-section">
//                 <h4>Photos</h4>
//                 <div class="detail-images">
//                     ${entry.images.map(img => `
//                         <img src="${img}" alt="Entry image">
//                     `).join('')}
//                 </div>
//             </div>
//         ` : ''}
        
//         ${entry.voice ? `
//             <div class="detail-section">
//                 <h4>Voice Note</h4>
//                 <audio controls class="detail-audio">
//                     <source src="${entry.voice}" type="audio/webm">
//                 </audio>
//             </div>
//         ` : ''}
        
//         ${entry.video ? `
//             <div class="detail-section">
//                 <h4>Video</h4>
//                 <video controls class="detail-video">
//                     <source src="${entry.video}" type="video/mp4">
//                 </video>
//             </div>
//         ` : ''}
//     `;
// }

// function deleteEntryById(entryId) {
//     const entries = getUserEntries();
//     const filteredEntries = entries.filter(e => e.id !== entryId);
//     saveUserEntries(filteredEntries);
//     showEntriesGrid();
// }

// function clearForm() {
//     document.getElementById('entryContent').value = '';
//     document.getElementById('imagePreview').innerHTML = '';
//     document.getElementById('videoPreview').innerHTML = '';
//     document.getElementById('voicePreview').classList.add('hidden');
//     currentEditId = null;
// }

// function loadMediaPreviews(entry) {
//     const imagePreview = document.getElementById('imagePreview');
//     const videoPreview = document.getElementById('videoPreview');
//     const voicePreview = document.getElementById('voicePreview');
    
//     imagePreview.innerHTML = '';
//     videoPreview.innerHTML = '';
//     voicePreview.classList.add('hidden');
    
//     if (entry.images) {
//         entry.images.forEach(img => {
//             const imgElement = document.createElement('img');
//             imgElement.src = img;
//             imgElement.className = 'media-preview';
//             imagePreview.appendChild(imgElement);
//         });
//     }
    
//     if (entry.video) {
//         const videoElement = document.createElement('video');
//         videoElement.src = entry.video;
//         videoElement.controls = true;
//         videoElement.className = 'media-preview';
//         videoPreview.appendChild(videoElement);
//     }
    
//     if (entry.voice) {
//         const audioElement = voicePreview.querySelector('audio');
//         audioElement.src = entry.voice;
//         voicePreview.classList.remove('hidden');
//     }
// }

// // Event Listeners
// newEntryBtn.addEventListener('click', () => showEntryForm());
// createFirstEntry.addEventListener('click', () => showEntryForm());
// viewAllBtn.addEventListener('click', showEntriesGrid);
// cancelBtn.addEventListener('click', showEntriesGrid);
// backToGrid.addEventListener('click', showEntriesGrid);

// editEntry.addEventListener('click', () => {
//     if (currentViewId) {
//         showEntryForm(currentViewId);
//     }
// });

// deleteEntry.addEventListener('click', () => {
//     if (currentViewId && confirm('Are you sure you want to delete this entry?')) {
//         deleteEntryById(currentViewId);
//     }
// });

// searchInput.addEventListener('input', () => {
//     if (!entriesGrid.classList.contains('hidden')) {
//         const entries = getUserEntries();
//         renderEntries(entries);
//     }
// });

// dateFilter.addEventListener('change', () => {
//     if (!entriesGrid.classList.contains('hidden')) {
//         const entries = getUserEntries();
//         renderEntries(entries);
//     }
// });

// // Form submission
// diaryForm.addEventListener('submit', function(e) {
//     e.preventDefault();
    
//     const content = document.getElementById('entryContent').value.trim();
//     if (!content) {
//         alert('Please write something in your entry');
//         return;
//     }
    
//     const entry = {
//         id: currentEditId || Date.now().toString(),
//         content: content,
//         date: currentEditId ? 
//             getUserEntries().find(e => e.id === currentEditId).date : 
//             new Date().toISOString(),
//         images: collectImages(),
//         voice: collectVoice(),
//         video: collectVideo()
//     };
    
//     const entries = getUserEntries();
    
//     if (currentEditId) {
//         const index = entries.findIndex(e => e.id === currentEditId);
//         if (index !== -1) {
//             entries[index] = entry;
//         }
//     } else {
//         entries.push(entry);
//     }
    
//     saveUserEntries(entries);
//     showEntriesGrid();
// });

// function collectImages() {
//     const images = [];
//     const imagePreview = document.getElementById('imagePreview');
//     const imgElements = imagePreview.querySelectorAll('img');
//     imgElements.forEach(img => {
//         images.push(img.src);
//     });
//     return images;
// }

// function collectVoice() {
//     const voicePreview = document.getElementById('voicePreview');
//     if (!voicePreview.classList.contains('hidden')) {
//         const audio = voicePreview.querySelector('audio');
//         return audio.dataset.mediaId || audio.src;
//     }
//     return null;
// }

// function collectVideo() {
//     const videoPreview = document.getElementById('videoPreview');
//     const video = videoPreview.querySelector('video');
//     return video ? (video.dataset.mediaId || video.src) : null;
// }

// // Initialize
// showEntriesGrid();
// });



// // Media Handling Module
// document.addEventListener('DOMContentLoaded', function() {
// const imageInput = document.getElementById('imageInput');
// const videoInput = document.getElementById('videoInput');
// const recordBtn = document.getElementById('recordBtn');
// const imagePreview = document.getElementById('imagePreview');
// const videoPreview = document.getElementById('videoPreview');
// const voicePreview = document.getElementById('voicePreview');

// let mediaRecorder;
// let recordedChunks = [];
// let isRecording = false;

// // Image handling
// imageInput.addEventListener('change', function(e) {
//     const files = Array.from(e.target.files);
    
//     files.forEach(file => {
//         if (file.type.startsWith('image/')) {
//             const reader = new FileReader();
//             reader.onload = function(e) {
//                 const img = document.createElement('img');
//                 img.src = e.target.result;
//                 img.className = 'media-preview';
//                 img.style.cursor = 'pointer';
//                 img.addEventListener('click', () => img.remove());
//                 imagePreview.appendChild(img);
//             };
//             reader.readAsDataURL(file);
//         }
//     });
// });

// // Video handling
// videoInput.addEventListener('change', function(e) {
//     const file = e.target.files[0];
//     if (file && file.type.startsWith('video/')) {
//         const reader = new FileReader();
//         reader.onload = function(e) {
//             videoPreview.innerHTML = '';
//             const video = document.createElement('video');
//             video.src = e.target.result;
//             video.controls = true;
//             video.className = 'media-preview';
//             video.style.cursor = 'pointer';
//             video.addEventListener('click', () => {
//                 if (confirm('Remove this video?')) {
//                     videoPreview.innerHTML = '';
//                 }
//             });
//             videoPreview.appendChild(video);
//         };
//         reader.readAsDataURL(file);
//     }
// });

// // Voice recording
// recordBtn.addEventListener('click', async function() {
//     if (!isRecording) {
//         try {
//             const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
//             mediaRecorder = new MediaRecorder(stream);
//             recordedChunks = [];
            
//             mediaRecorder.ondataavailable = function(e) {
//                 if (e.data.size > 0) {
//                     recordedChunks.push(e.data);
//                 }
//             };
            
//             mediaRecorder.onstop = function() {
//                 const blob = new Blob(recordedChunks, { type: 'audio/webm' });
//                 const reader = new FileReader();
//                 reader.onload = function(ev) {
//                     const dataUrl = ev.target.result;
//                     const audio = voicePreview.querySelector('audio');
//                     audio.src = dataUrl;
//                     voicePreview.classList.remove('hidden');
//                 };
//                 reader.readAsDataURL(blob);

//                 stream.getTracks().forEach(track => track.stop());
//             };
            
//             mediaRecorder.start();
//             isRecording = true;
//             recordBtn.innerHTML = `
//                 <i class="ri-stop-circle-line"></i>
//                 Stop Recording
//             `;
//             recordBtn.className = 'btn btn-secondary btn-small';
            
//         } catch (err) {
//             alert('Could not access microphone. Please check permissions.');
//         }
//     } else {
//         mediaRecorder.stop();
//         isRecording = false;
//         recordBtn.innerHTML = `
//             <i class="ri-record-circle-line"></i>
//             Record
//         `;
//         recordBtn.className = 'btn btn-danger btn-small';
//     }
// });
// });







// IndexedDB Helper Functions
const DB_NAME = 'JournalMediaDB';
const DB_VERSION = 1;
const STORE_NAME = 'mediaFiles';

let db;

// Initialize IndexedDB
function initDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            db = request.result;
            resolve(db);
        };
        
        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { keyPath: 'id' });
            }
        };
    });
}

// Save media file to IndexedDB
function saveMediaToDB(id, dataUrl) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction([STORE_NAME], 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.put({ id: id, data: dataUrl });
        
        request.onsuccess = () => resolve(id);
        request.onerror = () => reject(request.error);
    });
}

// Get media file from IndexedDB
function getMediaFromDB(id) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction([STORE_NAME], 'readonly');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.get(id);
        
        request.onsuccess = () => {
            if (request.result) {
                resolve(request.result.data);
            } else {
                resolve(null);
            }
        };
        request.onerror = () => reject(request.error);
    });
}

// Delete media file from IndexedDB
function deleteMediaFromDB(id) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction([STORE_NAME], 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.delete(id);
        
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

// Generate unique ID for media files
function generateMediaId() {
    return 'media_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Authentication Module
document.addEventListener('DOMContentLoaded', async function() {
    // Initialize IndexedDB first
    try {
        await initDB();
        console.log('IndexedDB initialized successfully');
    } catch (error) {
        console.error('Failed to initialize IndexedDB:', error);
        alert('Failed to initialize storage. Some features may not work properly.');
    }
    
    const authModal = document.getElementById('authModal');
    const appContainer = document.getElementById('appContainer');
    const authForm = document.getElementById('authForm');
    const toggleAuth = document.getElementById('toggleAuth');
    const logoutBtn = document.getElementById('logoutBtn');
    const userGreeting = document.getElementById('userGreeting');
    
    let isLoginMode = true;
    
    function checkAuth() {
        const currentUser = localStorage.getItem('currentUser');
        if (currentUser) {
            showApp(currentUser);
        } else {
            showAuth();
        }
    }
    
    function showAuth() {
        authModal.classList.remove('hidden');
        appContainer.classList.add('hidden');
    }
    
    function showApp(username) {
        authModal.classList.add('hidden');
        appContainer.classList.remove('hidden');
        userGreeting.textContent = `Welcome back, ${username}`;
    }
    
    toggleAuth.addEventListener('click', function() {
        isLoginMode = !isLoginMode;
        const formTitle = document.querySelector('#authModal h2');
        const submitBtn = document.querySelector('#authForm button[type="submit"]');
        
        if (isLoginMode) {
            formTitle.textContent = 'Welcome to Your Journal';
            submitBtn.textContent = 'Sign In';
            toggleAuth.textContent = "Don't have an account? Register";
        } else {
            formTitle.textContent = 'Create Your Account';
            submitBtn.textContent = 'Register';
            toggleAuth.textContent = 'Already have an account? Sign In';
        }
    });
    
    authForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        
        if (!username || !password) {
            alert('Please fill in all fields');
            return;
        }
        
        if (isLoginMode) {
            const users = JSON.parse(localStorage.getItem('journalUsers') || '{}');
            if (users[username] && users[username] === password) {
                localStorage.setItem('currentUser', username);
                showApp(username);
            } else {
                alert('Invalid username or password');
            }
        } else {
            const users = JSON.parse(localStorage.getItem('journalUsers') || '{}');
            if (users[username]) {
                alert('Username already exists');
                return;
            }
            users[username] = password;
            localStorage.setItem('journalUsers', JSON.stringify(users));
            localStorage.setItem('currentUser', username);
            showApp(username);
        }
    });
    
    logoutBtn.addEventListener('click', function() {
        localStorage.removeItem('currentUser');
        showAuth();
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
    });
    
    checkAuth();
});

// Entry Management Module
document.addEventListener('DOMContentLoaded', function() {
    const newEntryBtn = document.getElementById('newEntryBtn');
    const viewAllBtn = document.getElementById('viewAllBtn');
    const entryForm = document.getElementById('entryForm');
    const entriesGrid = document.getElementById('entriesGrid');
    const emptyState = document.getElementById('emptyState');
    const entryDetail = document.getElementById('entryDetail');
    const diaryForm = document.getElementById('diaryForm');
    const cancelBtn = document.getElementById('cancelBtn');
    const createFirstEntry = document.getElementById('createFirstEntry');
    const backToGrid = document.getElementById('backToGrid');
    const editEntry = document.getElementById('editEntry');
    const deleteEntry = document.getElementById('deleteEntry');
    const searchInput = document.getElementById('searchInput');
    const dateFilter = document.getElementById('dateFilter');
    
    let currentEditId = null;
    let currentViewId = null;
    
    function getCurrentUser() {
        return localStorage.getItem('currentUser');
    }
    
    function getUserEntries() {
        const user = getCurrentUser();
        return JSON.parse(localStorage.getItem(`entries_${user}`) || '[]');
    }
    
    function saveUserEntries(entries) {
        const user = getCurrentUser();
        try {
            localStorage.setItem(`entries_${user}`, JSON.stringify(entries));
        } catch (err) {
            console.error('Failed to save entries', err);
            alert('Failed to save entries. See console for details.');
        }
    }
    
    function showEntryForm(editId = null) {
        entryForm.classList.remove('hidden');
        entriesGrid.classList.add('hidden');
        emptyState.classList.add('hidden');
        entryDetail.classList.add('hidden');
        
        currentEditId = editId;
        const formTitle = document.getElementById('formTitle');
        const entryDateTime = document.getElementById('entryDateTime');
        
        if (editId) {
            formTitle.textContent = 'Edit Entry';
            const entries = getUserEntries();
            const entry = entries.find(e => e.id === editId);
            if (entry) {
                document.getElementById('entryContent').value = entry.content;
                entryDateTime.textContent = new Date(entry.date).toLocaleString();
                loadMediaPreviews(entry);
            }
        } else {
            formTitle.textContent = 'Create New Entry';
            entryDateTime.textContent = new Date().toLocaleString();
            clearForm();
        }
    }
    
    function showEntriesGrid() {
        entryForm.classList.add('hidden');
        entryDetail.classList.add('hidden');
        
        const entries = getUserEntries();
        if (entries.length === 0) {
            entriesGrid.classList.add('hidden');
            emptyState.classList.remove('hidden');
        } else {
            entriesGrid.classList.remove('hidden');
            emptyState.classList.add('hidden');
            renderEntries(entries);
        }
    }
    
    function renderEntries(entries) {
        const filteredEntries = filterEntries(entries);
        entriesGrid.innerHTML = '';
        
        filteredEntries.forEach(entry => {
            const card = createEntryCard(entry);
            entriesGrid.appendChild(card);
        });
    }
    
    function filterEntries(entries) {
        const searchTerm = searchInput.value.toLowerCase();
        const dateFilterValue = dateFilter.value;
        
        let filtered = entries.filter(entry => 
            entry.content.toLowerCase().includes(searchTerm)
        );
        
        if (dateFilterValue !== 'all') {
            const now = new Date();
            const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            
            filtered = filtered.filter(entry => {
                const entryDate = new Date(entry.date);
                
                switch (dateFilterValue) {
                    case 'today':
                        return entryDate >= today;
                    case 'week':
                        const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
                        return entryDate >= weekAgo;
                    case 'month':
                        return entryDate.getMonth() === now.getMonth() && 
                               entryDate.getFullYear() === now.getFullYear();
                    case 'year':
                        return entryDate.getFullYear() === now.getFullYear();
                    default:
                        return true;
                }
            });
        }
        
        return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    
    function createEntryCard(entry) {
        const card = document.createElement('div');
        card.className = 'diary-card';
        
        const preview = entry.content.length > 100 ? 
            entry.content.substring(0, 100) + '...' : entry.content;
        
        const mediaCount = (entry.images?.length || 0) + 
                         (entry.voice ? 1 : 0) + 
                         (entry.video ? 1 : 0);
        
        card.innerHTML = `
            <div class="card-header">
                <div class="card-date">
                    ${new Date(entry.date).toLocaleDateString()}
                </div>
                <div class="card-actions">
                    <button class="edit-btn icon-button icon-button-primary">
                        <i class="ri-edit-line"></i>
                    </button>
                    <button class="delete-btn icon-button icon-button-danger">
                        <i class="ri-delete-bin-line"></i>
                    </button>
                </div>
            </div>
            
            <p class="card-content">${preview}</p>
            
            ${mediaCount > 0 ? `
                <div class="card-media-info">
                    <i class="ri-attachment-line"></i>
                    ${mediaCount} media file${mediaCount > 1 ? 's' : ''}
                </div>
            ` : ''}
        `;
        
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.edit-btn') && !e.target.closest('.delete-btn')) {
                showEntryDetail(entry.id);
            }
        });
        
        card.querySelector('.edit-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            showEntryForm(entry.id);
        });
        
        card.querySelector('.delete-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            if (confirm('Are you sure you want to delete this entry?')) {
                deleteEntryById(entry.id);
            }
        });
        
        return card;
    }
    
    async function showEntryDetail(entryId) {
        currentViewId = entryId;
        const entries = getUserEntries();
        const entry = entries.find(e => e.id === entryId);
        
        if (!entry) return;
        
        entryForm.classList.add('hidden');
        entriesGrid.classList.add('hidden');
        emptyState.classList.add('hidden');
        entryDetail.classList.remove('hidden');
        
        const content = document.getElementById('entryDetailContent');
        
        // Load media from IndexedDB
        let imagesHtml = '';
        if (entry.images && entry.images.length > 0) {
            const imagePromises = entry.images.map(async (imgObj) => {
                const dataUrl = await getMediaFromDB(imgObj.id);
                if (!dataUrl) return '';
                const w = imgObj.width ? ` width="${imgObj.width}"` : '';
                const h = imgObj.height ? ` height="${imgObj.height}"` : '';
                return `<img src="${dataUrl}" alt="Entry image"${w}${h}>`;
            });
            const imageElements = await Promise.all(imagePromises);
            imagesHtml = `
                <div class="detail-section">
                    <h4>Photos</h4>
                    <div class="detail-images">
                        ${imageElements.join('')}
                    </div>
                </div>
            `;
        }
        
        let voiceHtml = '';
        if (entry.voice) {
            const voiceData = await getMediaFromDB(entry.voice);
            if (voiceData) {
                voiceHtml = `
                    <div class="detail-section">
                        <h4>Voice Note</h4>
                        <audio controls class="detail-audio">
                            <source src="${voiceData}" type="audio/webm">
                        </audio>
                    </div>
                `;
            }
        }
        
        let videoHtml = '';
        if (entry.video) {
            const videoData = await getMediaFromDB(entry.video.id);
            if (videoData) {
                const w = entry.video.width ? ` width="${entry.video.width}"` : '';
                const h = entry.video.height ? ` height="${entry.video.height}"` : '';
                videoHtml = `
                    <div class="detail-section">
                        <h4>Video</h4>
                        <video controls class="detail-video"${w}${h}>
                            <source src="${videoData}" type="video/mp4">
                        </video>
                    </div>
                `;
            }
        }
        
        content.innerHTML = `
            <div class="detail-section">
                <div class="detail-date">
                    ${new Date(entry.date).toLocaleString()}
                </div>
                <div class="detail-content">
                    ${entry.content}
                </div>
            </div>
            ${imagesHtml}
            ${voiceHtml}
            ${videoHtml}
        `;
    }
    
    async function deleteEntryById(entryId) {
        const entries = getUserEntries();
        const entry = entries.find(e => e.id === entryId);
        
        if (entry) {
            // Delete media files from IndexedDB (supporting objects with id + size)
            if (entry.images) {
                for (const imgObj of entry.images) {
                    if (imgObj && imgObj.id) await deleteMediaFromDB(imgObj.id);
                }
            }
            if (entry.voice) {
                if (typeof entry.voice === 'string') {
                    await deleteMediaFromDB(entry.voice);
                } else if (entry.voice.id) {
                    await deleteMediaFromDB(entry.voice.id);
                }
            }
            if (entry.video) {
                if (typeof entry.video === 'string') {
                    await deleteMediaFromDB(entry.video);
                } else if (entry.video.id) {
                    await deleteMediaFromDB(entry.video.id);
                }
            }
        }
        
        const filteredEntries = entries.filter(e => e.id !== entryId);
        saveUserEntries(filteredEntries);
        showEntriesGrid();
    }
    
    function clearForm() {
        document.getElementById('entryContent').value = '';
        document.getElementById('imagePreview').innerHTML = '';
        document.getElementById('videoPreview').innerHTML = '';
        document.getElementById('voicePreview').classList.add('hidden');
        currentEditId = null;
    }
    
    async function loadMediaPreviews(entry) {
        const imagePreview = document.getElementById('imagePreview');
        const videoPreview = document.getElementById('videoPreview');
        const voicePreview = document.getElementById('voicePreview');
        
        imagePreview.innerHTML = '';
        videoPreview.innerHTML = '';
        voicePreview.classList.add('hidden');
        
        if (entry.images) {
            for (const imgObj of entry.images) {
                const dataUrl = await getMediaFromDB(imgObj.id);
                if (dataUrl) {
                    const imgElement = document.createElement('img');
                    imgElement.src = dataUrl;
                    imgElement.className = 'media-preview';
                    imgElement.dataset.mediaId = imgObj.id;
                    if (imgObj.width) {
                        imgElement.style.width = imgObj.width + 'px';
                        imgElement.dataset.width = imgObj.width;
                    }
                    if (imgObj.height) {
                        imgElement.style.height = imgObj.height + 'px';
                        imgElement.dataset.height = imgObj.height;
                    }
                    imgElement.style.cursor = 'pointer';
                    imgElement.addEventListener('click', () => imgElement.remove());
                    imagePreview.appendChild(imgElement);
                }
            }
        }
        
        if (entry.video) {
            const videoData = await getMediaFromDB(entry.video.id);
            if (videoData) {
                const videoElement = document.createElement('video');
                videoElement.src = videoData;
                videoElement.controls = true;
                videoElement.className = 'media-preview';
                videoElement.dataset.mediaId = entry.video.id;
                if (entry.video.width) {
                    videoElement.style.width = entry.video.width + 'px';
                    videoElement.dataset.width = entry.video.width;
                }
                if (entry.video.height) {
                    videoElement.style.height = entry.video.height + 'px';
                    videoElement.dataset.height = entry.video.height;
                }
                videoElement.style.cursor = 'pointer';
                videoElement.addEventListener('click', () => {
                    if (confirm('Remove this video?')) {
                        videoPreview.innerHTML = '';
                    }
                });
                videoPreview.appendChild(videoElement);
            }
        }
        
        if (entry.voice) {
            const voiceData = await getMediaFromDB(entry.voice);
            if (voiceData) {
                const audioElement = voicePreview.querySelector('audio');
                audioElement.src = voiceData;
                audioElement.dataset.mediaId = entry.voice;
                voicePreview.classList.remove('hidden');
            }
        }
    }
    
    // Event Listeners
    newEntryBtn.addEventListener('click', () => showEntryForm());
    createFirstEntry.addEventListener('click', () => showEntryForm());
    viewAllBtn.addEventListener('click', showEntriesGrid);
    cancelBtn.addEventListener('click', showEntriesGrid);
    backToGrid.addEventListener('click', showEntriesGrid);
    
    editEntry.addEventListener('click', () => {
        if (currentViewId) {
            showEntryForm(currentViewId);
        }
    });
    
    deleteEntry.addEventListener('click', () => {
        if (currentViewId && confirm('Are you sure you want to delete this entry?')) {
            deleteEntryById(currentViewId);
        }
    });
    
    searchInput.addEventListener('input', () => {
        if (!entriesGrid.classList.contains('hidden')) {
            const entries = getUserEntries();
            renderEntries(entries);
        }
    });
    
    dateFilter.addEventListener('change', () => {
        if (!entriesGrid.classList.contains('hidden')) {
            const entries = getUserEntries();
            renderEntries(entries);
        }
    });
    
    // Form submission
    diaryForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const content = document.getElementById('entryContent').value.trim();
        if (!content) {
            alert('Please write something in your entry');
            return;
        }
        
        // Show loading indicator
        const submitBtn = diaryForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Saving...';
        submitBtn.disabled = true;
        
        try {
            const entry = {
                id: currentEditId || Date.now().toString(),
                content: content,
                date: currentEditId ? 
                    getUserEntries().find(e => e.id === currentEditId).date : 
                    new Date().toISOString(),
                images: await collectImages(),
                voice: await collectVoice(),
                video: await collectVideo()
            };
            
            const entries = getUserEntries();
            
            if (currentEditId) {
                const index = entries.findIndex(e => e.id === currentEditId);
                if (index !== -1) {
                    // Delete old media files if they're being replaced (compare ids)
                    const oldEntry = entries[index];
                    if (oldEntry.images) {
                        const newIds = (entry.images || []).map(i => i.id);
                        for (const imgObj of oldEntry.images) {
                            if (imgObj && imgObj.id && !newIds.includes(imgObj.id)) {
                                await deleteMediaFromDB(imgObj.id);
                            }
                        }
                    }
                    if (oldEntry.voice) {
                        const oldVoiceId = typeof oldEntry.voice === 'string' ? oldEntry.voice : oldEntry.voice && oldEntry.voice.id;
                        const newVoiceId = typeof entry.voice === 'string' ? entry.voice : entry.voice && entry.voice.id;
                        if (oldVoiceId && oldVoiceId !== newVoiceId) await deleteMediaFromDB(oldVoiceId);
                    }
                    if (oldEntry.video) {
                        const oldVideoId = typeof oldEntry.video === 'string' ? oldEntry.video : oldEntry.video && oldEntry.video.id;
                        const newVideoId = typeof entry.video === 'string' ? entry.video : entry.video && entry.video.id;
                        if (oldVideoId && oldVideoId !== newVideoId) await deleteMediaFromDB(oldVideoId);
                    }
                    entries[index] = entry;
                }
            } else {
                entries.push(entry);
            }
            
            saveUserEntries(entries);
            showEntriesGrid();
        } catch (error) {
            console.error('Error saving entry:', error);
            alert('Failed to save entry. Please try again.');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
    
    async function collectImages() {
        const mediaObjs = [];
        const imagePreview = document.getElementById('imagePreview');
        const imgElements = imagePreview.querySelectorAll('img');

        for (const img of imgElements) {
            const width = img.dataset.width ? parseInt(img.dataset.width, 10) : (img.width || null);
            const height = img.dataset.height ? parseInt(img.dataset.height, 10) : (img.height || null);

            if (img.dataset.mediaId) {
                mediaObjs.push({ id: img.dataset.mediaId, width: width || null, height: height || null });
            } else {
                const mediaId = generateMediaId();
                await saveMediaToDB(mediaId, img.src);
                mediaObjs.push({ id: mediaId, width: width || null, height: height || null });
            }
        }

        return mediaObjs;
    }
    
    async function collectVoice() {
        const voicePreview = document.getElementById('voicePreview');
        if (!voicePreview.classList.contains('hidden')) {
            const audio = voicePreview.querySelector('audio');
            
            // If audio already has a mediaId (from editing), return it
            if (audio.dataset.mediaId) {
                return audio.dataset.mediaId;
            } else {
                // New audio, save to IndexedDB
                const mediaId = generateMediaId();
                await saveMediaToDB(mediaId, audio.src);
                return mediaId;
            }
        }
        return null;
    }
    
    async function collectVideo() {
        const videoPreview = document.getElementById('videoPreview');
        const video = videoPreview.querySelector('video');

        if (video) {
            const width = video.dataset.width ? parseInt(video.dataset.width, 10) : (video.width || null);
            const height = video.dataset.height ? parseInt(video.dataset.height, 10) : (video.height || null);

            if (video.dataset.mediaId) {
                return { id: video.dataset.mediaId, width: width || null, height: height || null };
            } else {
                const mediaId = generateMediaId();
                await saveMediaToDB(mediaId, video.src);
                return { id: mediaId, width: width || null, height: height || null };
            }
        }
        return null;
    }
    
    // Initialize
    showEntriesGrid();
});

// Media Handling Module
document.addEventListener('DOMContentLoaded', function() {
    const imageInput = document.getElementById('imageInput');
    const videoInput = document.getElementById('videoInput');
    const imageWidthInput = document.getElementById('imageWidthInput');
    const imageHeightInput = document.getElementById('imageHeightInput');
    const videoWidthInput = document.getElementById('videoWidthInput');
    const videoHeightInput = document.getElementById('videoHeightInput');
    const recordBtn = document.getElementById('recordBtn');
    const imagePreview = document.getElementById('imagePreview');
    const videoPreview = document.getElementById('videoPreview');
    const voicePreview = document.getElementById('voicePreview');
    
    let mediaRecorder;
    let recordedChunks = [];
    let isRecording = false;
    
    // Image handling
    imageInput.addEventListener('change', function(e) {
        const files = Array.from(e.target.files);
        
        files.forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.className = 'media-preview';
                    img.style.cursor = 'pointer';
                    // apply custom sizing if provided
                    if (imageWidthInput && imageWidthInput.value) {
                        img.style.width = imageWidthInput.value + 'px';
                        img.dataset.width = imageWidthInput.value;
                    }
                    if (imageHeightInput && imageHeightInput.value) {
                        img.style.height = imageHeightInput.value + 'px';
                        img.dataset.height = imageHeightInput.value;
                    }
                    img.addEventListener('click', () => img.remove());
                    imagePreview.appendChild(img);
                };
                reader.readAsDataURL(file);
            }
        });
    });
    
    // Video handling
    videoInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file && file.type.startsWith('video/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                videoPreview.innerHTML = '';
                const video = document.createElement('video');
                video.src = e.target.result;
                video.controls = true;
                video.className = 'media-preview';
                video.style.cursor = 'pointer';
                // apply custom sizing if provided
                if (videoWidthInput && videoWidthInput.value) {
                    video.style.width = videoWidthInput.value + 'px';
                    video.dataset.width = videoWidthInput.value;
                }
                if (videoHeightInput && videoHeightInput.value) {
                    video.style.height = videoHeightInput.value + 'px';
                    video.dataset.height = videoHeightInput.value;
                }
                video.addEventListener('click', () => {
                    if (confirm('Remove this video?')) {
                        videoPreview.innerHTML = '';
                    }
                });
                videoPreview.appendChild(video);
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Voice recording
    recordBtn.addEventListener('click', async function() {
        if (!isRecording) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                mediaRecorder = new MediaRecorder(stream);
                recordedChunks = [];
                
                mediaRecorder.ondataavailable = function(e) {
                    if (e.data.size > 0) {
                        recordedChunks.push(e.data);
                    }
                };
                
                mediaRecorder.onstop = function() {
                    const blob = new Blob(recordedChunks, { type: 'audio/webm' });
                    const reader = new FileReader();
                    reader.onload = function(ev) {
                        const dataUrl = ev.target.result;
                        const audio = voicePreview.querySelector('audio');
                        audio.src = dataUrl;
                        voicePreview.classList.remove('hidden');
                    };
                    reader.readAsDataURL(blob);

                    stream.getTracks().forEach(track => track.stop());
                };
                
                mediaRecorder.start();
                isRecording = true;
                recordBtn.innerHTML = `
                    <i class="ri-stop-circle-line"></i>
                    Stop Recording
                `;
                recordBtn.className = 'btn btn-secondary btn-small';
                
            } catch (err) {
                alert('Could not access microphone. Please check permissions.');
            }
        } else {
            mediaRecorder.stop();
            isRecording = false;
            recordBtn.innerHTML = `
                <i class="ri-record-circle-line"></i>
                Record
            `;
            recordBtn.className = 'btn btn-danger btn-small';
        }
    });
});