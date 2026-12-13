// Shared header and footer for every page of the RSAI Lab site.
// Edit the menu or the contact details here once; all pages update.
{
const NAV = [
  ['index.html', 'Home'],
  ['research.html', 'Research'],
  ['tools.html', 'Tools'],
  ['projects.html', 'Projects'],
  ['team.html', 'Team'],
  ['publications.html', 'Publications'],
  ['training.html', 'Courses & Outreach'],
  ['join.html', 'Join Us']
];
const EMAIL = 'Maitiniyazi.Maimaitijiang@sdstate.edu';

const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

const header = document.getElementById('site-header');
if (header) header.innerHTML = `<div class="wrap">
  <a class="brand" href="index.html" aria-label="RSAI Lab home">
    <img src="emblem.png" alt="" width="57" height="50">
    <span><b>RSAI Lab</b><small>Remote Sensing and Agricultural Intelligence Lab</small></span>
  </a>
  <nav aria-label="Main">${NAV.map(([href, label]) =>
    `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
</div>`;

const footer = document.getElementById('site-footer');
if (footer) footer.innerHTML = `<div class="wrap">
  <div><img class="flogo" src="logo.png" alt="RSAI Lab — Remote Sensing and Agricultural Intelligence" width="220" height="229"></div>
  <div><h3>RSAI Lab</h3><p>Remote Sensing and Agricultural Intelligence Lab<br>Department of Geography &amp; Geospatial Sciences<br>College of Natural Sciences<br>South Dakota State University<br>Brookings, SD 57007</p></div>
  <div><h3>Contact</h3><p>Dr. Maitiniyazi Maimaitijiang<br><a href="mailto:${EMAIL}">${EMAIL.replace('@','<wbr>@')}</a><br>Wecota Hall, Room 115I</p></div>
  <div><h3>Explore</h3><ul class="flinks">${NAV.map(([href,label])=>`<li><a href="${href}">${label}</a></li>`).join('')}</ul></div>
  <div><h3>Affiliations</h3><p><a href="https://arise-institute.github.io/">ARISE Research Cluster</a><br>Geospatial Sciences Center of Excellence (GSCE)</p></div>
  <div class="disc">
    <p><b>Disclaimer:</b> This website is not an official website of South Dakota State University. The views and opinions expressed on this site are solely those of the author(s) and do not represent the official positions, policies or views of South Dakota State University.</p>
    <p>© ${new Date().getFullYear()} RSAI Lab</p>
  </div>
</div>`;
}

// helpers shared by pages
window.ini = n => n.split(/[\s-]+/).filter(w => /^[A-Z]/.test(w)).map(w => w[0]).slice(0, 2).join('');
