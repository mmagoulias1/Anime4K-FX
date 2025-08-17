// At the top of the file
browser.storage.local.get(['firstRun', 'showFpsWindow'], result => {
    if (result.firstRun) {
        document.getElementById('first-run-warning').style.display = 'block';
        // Force show FPS window if not already shown
        if (!result.showFpsWindow) {
            browser.storage.local.set({ showFpsWindow: true });
        }
    }
}); 

const siteList = document.getElementById('site-list');
const addSiteButton = document.getElementById('add-site');
const newSiteInput = document.getElementById('new-site');

function updateSiteList(sites) {
  // Clear existing content
  siteList.textContent = '';
  
  sites.forEach(site => {
    const item = document.createElement('div');
    item.className = 'site-item';

    const text = document.createElement('span');
    text.textContent = site;

    const button = document.createElement('button');
    button.className = 'remove-site';
    button.textContent = '×';
    button.dataset.site = site;

    item.append(text, button);
    siteList.appendChild(item);
  });
}

addSiteButton.addEventListener('click', () => {
  const domain = newSiteInput.value.trim().toLowerCase();
  if (validHostname(domain)) {
    browser.storage.local.get(['enabledSites'], result => {
      const sites = new Set(result.enabledSites || []);
      sites.add(domain);
      browser.storage.local.set({ enabledSites: [...sites] });
      updateSiteList([...sites]);
      newSiteInput.value = '';
    });
  }
});

// Initial load
browser.storage.local.get(['enabledSites'], result => {
  updateSiteList(result.enabledSites || []);
}); 

function validHostname(domain) {
  return /^(?!-)([a-z0-9-]{1,63}(?<!-)\.)+[a-z]{2,63}$/i.test(domain);
} 