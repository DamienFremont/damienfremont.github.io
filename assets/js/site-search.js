// REF: https://www.stephanmiller.com/static-site-search/
// Used by /search/ and /tag/. Text from the index is set with textContent, never parsed as HTML.

var SEARCH_FIELDS = ['id', 'title', 'author', 'category', 'tags', 'content'];

function getQuery(variable) {
  var query = window.location.search.substring(1);
  var vars = query.split('&');

  for (var i = 0; i < vars.length; i++) {
    var pair = vars[i].split('=');

    if (pair[0] === variable) {
      return decodeURIComponent((pair[1] || '').replace(/\+/g, '%20'));
    }
  }
}

function createElement(tag, className, text) {
  var element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

// Same look as _includes/components/post-item-horizontal.html
function resultCard(item) {
  var link = createElement('a', 'text-decoration-none');
  link.href = item.url;

  var card = createElement('div', 'card shadow site-result');
  var row = createElement('div', 'row g-0');

  var imageColumn = createElement('div', 'col-3');
  var image = createElement('img', 'img-fluid rounded-start');
  image.src = item.thumbnail;
  image.alt = 'thumbnail';
  image.loading = 'lazy';
  imageColumn.append(image);

  var body = createElement('div', 'card-body');
  var title = createElement('h2', 'card-title h6 fw-bold text-limit-line-2');
  if (item.strapline) {
    title.append(createElement('span', 'site-strapline', item.strapline), ' ');
  }
  title.append(item.title);

  var meta = createElement('small', 'text-body-secondary text-limit-line-1');
  var tags = item.tags ? item.tags.split(', ').slice(0, 3) : [];
  meta.textContent = [item.date].concat(tags).join(' · ');
  var text = createElement('p', 'card-text');
  text.append(meta);

  body.append(title, text);
  var bodyColumn = createElement('div', 'col');
  bodyColumn.append(body);

  row.append(imageColumn, bodyColumn);
  card.append(row);
  link.append(card);
  return link;
}

function showResults(results, store, searchTerm) {
  var searchResults = document.getElementById('search-results');
  searchResults.replaceChildren();

  if (results.length) {
    for (var i = 0; i < results.length; i++) {
      var item = createElement('li');
      item.append(resultCard(store[results[i].ref]));
      searchResults.append(item);
    }
  } else {
    searchResults.append(createElement('li', 'site-results-empty',
      'No results found for "' + searchTerm + '". Try another word, or browse all posts.'));
  }
}

function searchResult(json, searchTerm, fields) {
  // The title field is given more weight with the "boost" parameter
  var idx = lunr(function () {
    for (var i = 0; i < fields.length; i++) {
      this.field(fields[i], fields[i] === 'title' ? { boost: 10 } : undefined);
    }

    for (var key in json) {
      this.add(Object.assign({ 'id': key }, json[key]));
    }
  });

  var results;
  try {
    results = idx.search(searchTerm);
  } catch (error) { // Lunr rejects some characters, such as a lone ":"
    results = [];
  }
  showResults(results, json, searchTerm);
}

function searchFromUrl(url, fields) {
  var searchTerm = getQuery('query');
  if (searchTerm) {
    var searchBox = document.getElementById('search-box');
    if (searchBox) searchBox.value = searchTerm;
    var searchLabel = document.getElementById('search-term');
    if (searchLabel) searchLabel.textContent = searchTerm;

    fetch(url)
      .then(response => response.json())
      .then(json => searchResult(json, searchTerm, fields || SEARCH_FIELDS))
      .catch(error => console.log(error));
  }
}
