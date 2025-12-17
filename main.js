function resetButtons(buttonIds, button) {
  buttonIds.forEach((id) => (document.getElementById(id).disabled = false));
  document.getElementById(button.id).disabled = true;
  showResult(false);
}

function getNasa(searchQuery, button) {
  document.getElementById('container').classList.add('fetching');
  document.getElementById(button.id).disabled = true;

  fetch(
    'https://images-api.nasa.gov/search?q=' + searchQuery + '&media_type=image',
    { method: 'GET' }
  )
    .then((response) => response.json())
    .then((response) => {
      const items = response.collection.items.map((item) => {
        return {
          href: item.links[0].href,
          title: item.data[0].title,
        };
      });

      setTitle(searchQuery);
      setNasa(items);
    })
    .catch((error) => console.error(error))
    .finally(() => {
      document.getElementById('container').classList.remove('fetching');
      document.getElementById('btn-reset').disabled = false;
    });
}

function setNasa(nasaItems) {
  const list = buildList(nasaItems);
  showResult(true, list);
}

function setTitle(searchQuery) {
  let div_title = document.querySelector('.title-result');
  let res = [];
  switch (searchQuery) {
    case 'project-mercury':
      res = { title: 'Mercury', data: '1961 - 1963' };
      break;
    case 'project-gemini':
      res = { title: 'Gemini', data: '1965 - 1966' };
      break;
    case 'project-apollo':
      res = { title: 'Apollo', data: '1967 - 1972' };
      break;
    default:
      break;
  }
  div_title.innerHTML = `<h1>${res.title}</h1><span>${res.data}</span>`;
}

function showResult(bool, data = '') {
  let div_result = document.querySelector('.result');
  let title_reset = document.querySelector('.title-reset');
  let btn_group = document.querySelector('.btn-group');
  let myList = document.getElementById('myList');

  if (bool) {
    btn_group.style.display = 'none';
    div_result.style.display = 'flex';
    title_reset.style.display = 'flex';
    myList.innerHTML = data;
  } else {
    btn_group.style.display = 'flex';
    div_result.style.display = 'none';
    title_reset.style.display = 'none';
    myList.innerHTML = data;
  }
}

function buildList(items) {
  const list = [];
  items.map((item) => {
    list.push(`<li class="banner-item" 
    style="background-image: url('${item.href}');">
    <div class="name-item">
      <strong>${item.title}</strong>
    </div>
  </li>`);
  });
  return list.toString().replace(/,/g, '');
}
