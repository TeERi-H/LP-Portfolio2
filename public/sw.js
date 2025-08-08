const CACHE_NAME = 'lp-portfolio-v1.0.0'
const STATIC_CACHE_URLS = [
  '/',
  '/_next/static/css/',
  '/_next/static/js/',
  '/favicon.ico',
  '/logo.png',
  '/manifest.json',
  '/offline.html'
]

// Install event - cache static resources
self.addEventListener('install', (event) => {
  console.log('[SW] Installing service worker...')
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching static resources')
        return cache.addAll(STATIC_CACHE_URLS.filter(url => !url.includes('undefined')))
      })
      .then(() => {
        console.log('[SW] Skip waiting...')
        return self.skipWaiting()
      })
      .catch((error) => {
        console.error('[SW] Cache installation failed:', error)
      })
  )
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating service worker...')
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME) {
              console.log('[SW] Deleting old cache:', cacheName)
              return caches.delete(cacheName)
            }
          })
        )
      })
      .then(() => {
        console.log('[SW] Taking control of all clients')
        return self.clients.claim()
      })
  )
})

// Fetch event - serve from cache with network fallback
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return
  }

  // Skip external requests
  const url = new URL(event.request.url)
  if (url.origin !== location.origin) {
    return
  }

  // Skip API routes
  if (url.pathname.startsWith('/api/')) {
    return
  }

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          console.log('[SW] Serving from cache:', event.request.url)
          return response
        }

        console.log('[SW] Fetching from network:', event.request.url)
        return fetch(event.request)
          .then((response) => {
            // Don't cache non-successful responses
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response
            }

            // Cache successful responses
            const responseToCache = response.clone()
            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache)
              })

            return response
          })
          .catch((error) => {
            console.error('[SW] Fetch failed:', error)
            
            // Return offline page for navigation requests
            if (event.request.destination === 'document') {
              return caches.match('/offline.html')
            }
            
            throw error
          })
      })
  )
})

// Background sync for form submissions
self.addEventListener('sync', (event) => {
  console.log('[SW] Background sync triggered:', event.tag)
  
  if (event.tag === 'contact-form-sync') {
    event.waitUntil(
      // Handle offline form submissions
      syncContactForm()
    )
  }
})

// Handle contact form sync
async function syncContactForm() {
  try {
    const formSubmissions = await getStoredFormSubmissions()
    
    for (const submission of formSubmissions) {
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(submission.data)
        })

        if (response.ok) {
          await removeFormSubmission(submission.id)
          console.log('[SW] Form submission synced successfully')
        }
      } catch (error) {
        console.error('[SW] Failed to sync form submission:', error)
      }
    }
  } catch (error) {
    console.error('[SW] Background sync failed:', error)
  }
}

// Helper functions for IndexedDB storage
async function getStoredFormSubmissions() {
  // In a real implementation, you'd use IndexedDB
  // For now, return empty array
  return []
}

async function removeFormSubmission(id) {
  // In a real implementation, you'd remove from IndexedDB
  console.log('[SW] Would remove form submission:', id)
}

// Push notification handling
self.addEventListener('push', (event) => {
  console.log('[SW] Push message received')
  
  const options = {
    body: event.data ? event.data.text() : 'New notification from LP Portfolio',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      url: '/'
    },
    actions: [
      {
        action: 'open',
        title: '開く',
        icon: '/icons/open-icon.png'
      },
      {
        action: 'close',
        title: '閉じる',
        icon: '/icons/close-icon.png'
      }
    ]
  }

  event.waitUntil(
    self.registration.showNotification('LP Portfolio', options)
  )
})

// Notification click handling
self.addEventListener('notificationclick', (event) => {
  console.log('[SW] Notification click received')
  
  event.notification.close()

  if (event.action === 'open') {
    event.waitUntil(
      clients.openWindow(event.notification.data.url || '/')
    )
  }
})

// Performance monitoring
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'PERFORMANCE_METRICS') {
    console.log('[SW] Performance metrics received:', event.data.metrics)
    
    // In a real implementation, you could send these to analytics
    // For now, just log them
  }
})

console.log('[SW] Service worker loaded successfully')