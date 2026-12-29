// REF: https://www.stephanmiller.com/static-site-search/
// /search/ calls findByText(), /tag/ calls findByTag(). Text from the index is set with textContent, never parsed as HTML.

/* PUBLIC ******************************** */

// Search page: posts that contain the words, best match first. Needs lunr
function findByText(url) {
  var searchTerm = getQuery('query');
  if (!searchTerm) return;
  document.getElementById('search-box').value = searchTerm;

  loadPosts(url, posts => {
    var index = lunr(function () {
      this.field('id');
      this.field('title', { boost: 10 }); // The title counts more
      this.field('author');
      this.field('category');
      this.field('tags');
      this.field('content');

      for (var key in posts) {
        this.add(Object.assign({ 'id': key }, posts[key]));
      }
    });

    var keys = [];
    try {
      keys = index.search(searchTerm).map(result => result.ref);
    } catch (error) { // Lunr rejects some characters, such as a lone ":"
    }
    showResults(keys, posts, searchTerm);
  });
}

// Tag page: posts with exactly this tag, newest first. Without lunr, which ignores common words such as "other"
function findByTag(url) {
  var tag = getQuery('query');
  if (!tag) return;
  document.getElementById('search-term').textContent = tag;

  loadPosts(url, posts => {
    var keys = Object.keys(posts).filter(key => posts[key].tags.split(', ').includes(tag.trim().toLowerCase()));
    showResults(keys, posts, tag);
  });
}

/* PRIVATE: SEARCH ******************************** */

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

// "keys" are the posts to show, in order
function showResults(keys, store, searchTerm) {
  var searchResults = document.getElementById('search-results');
  searchResults.replaceChildren();

  if (keys.length) {
    for (var i = 0; i < keys.length; i++) {
      var item = createElement('li');
      item.append(resultCard(store[keys[i]]));
      searchResults.append(item);
    }
  } else {
    searchResults.append(createElement('li', 'site-results-empty',
      'No results found for "' + searchTerm + '". Try another word, or browse all posts.'));
  }
}

function loadPosts(url, callback) {
  fetch(url)
    .then(response => response.json())
    .then(callback)
    .catch(error => console.log(error));
}
