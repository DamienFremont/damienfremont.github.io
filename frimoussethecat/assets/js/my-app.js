const POSTS_PER_ROW = 3;
const FIRST_ROWS_DESKTOP = 6;
const FIRST_ROWS_MOBILE = 8;
const NEXT_ROWS = 8; // each time the end of the grid is reached
const DESCRIPTION_SUFFIX = ' - Frimousse the Cat. #pet #cat #tabbycat';

// ---------- PUBLIC ----------
// Called by the html pages

// index.html: show the full size avatar and the posts, newest first
async function initIndexPage() {
    // avatar
    document.getElementById('avatarImg').src = './content/avatar.x512.webp';
    // posts
    const posts = await fetchPosts();
    loadPostsOnScroll(posts.reverse());
}

// post.html: show the post given in the address (?post=...), the links to its neighbours (desktop) and the older posts (mobile)
async function initPostPage() {
    const paramValue = new URL(window.location).searchParams.get('post');
    if (paramValue) {
        document.getElementById('post-img').src = `./content/posts/${paramValue}.webp`;
        document.getElementById('post-title').textContent = formatDescription(paramValue);

        // posts are sorted from the oldest to the newest
        const posts = await fetchPosts();
        const index = posts.findIndex((post) => post.name === paramValue);
        if (index >= 0) {
            showPostLink('post-newer', posts[index + 1]);
            showPostLink('post-older', posts[index - 1]);
            posts.slice(0, index).reverse().forEach(appendFeedPost);
        }
    }
}

// ---------- HELPERS ----------
// Used only in this file

// Read the posts of api/posts-index.json (empty list if it can't be read)
async function fetchPosts() {
    const response = await fetch('./api/posts-index.json');
    if (!response.ok) {
        console.error(`posts-index.json: ${response.status}`);
        return [];
    }
    const { posts } = await response.json();
    return posts;
}

// Show the first rows of posts, then the next ones each time the end of the grid is reached
function loadPostsOnScroll(posts) {
    const end = document.getElementById('posts-end');
    const isDesktop = window.matchMedia('(min-width: 992px)').matches;
    const loadRows = (rows) => posts.splice(0, rows * POSTS_PER_ROW).forEach(appendPost);

    const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) {
            return;
        }
        loadRows(NEXT_ROWS);
        // Observe again: the end can still be on screen on a tall window
        observer.disconnect();
        if (posts.length) {
            observer.observe(end);
        }
    }, { rootMargin: '10px' }); // the end can stop just below the screen (rounding)

    loadRows(isDesktop ? FIRST_ROWS_DESKTOP : FIRST_ROWS_MOBILE);
    if (posts.length) {
        observer.observe(end);
    }
}

// Add one post to the page, from the template of index.html
function appendPost(post) {
    const item = document.getElementById('post-template').content.cloneNode(true);
    item.querySelector('a').href = getPostUrl(post);

    // Small picture first, then the full size one
    const img = item.querySelector('img');
    img.src = post.thumbnailpath;
    // const fullImg = new Image();
    // fullImg.onload = () => { img.src = post.filepath; };
    // fullImg.src = post.filepath;

    document.getElementById('posts').append(item);
}

// Add one post below the others in post.html (the browser loads its picture when it gets close to the screen)
function appendFeedPost(post) {
    const item = document.getElementById('feed-template').content.cloneNode(true);
    item.querySelector('.feed-img').src = post.filepath;
    item.querySelector('.feed-title').textContent = formatDescription(post.name);
    document.getElementById('feed').append(item);
}

// Show a link of post.html to another post (it stays hidden if there is none)
function showPostLink(id, post) {
    if (post) {
        const link = document.getElementById(id);
        link.href = getPostUrl(post);
        link.hidden = false;
    }
}

function getPostUrl(post) {
    return `./post.html?post=${encodeURIComponent(post.name)}`;
}

// Text below the picture of a post
function formatDescription(filename) {
    return formatFilenameToDatePlace(filename) + DESCRIPTION_SUFFIX;
}

// 20220212_005832-compressed => 2022-02-12 00:58
// 20220212_005832-nantes => 2022-02-12 00:58 (Nantes)
// date only if the time is not valid, the name if there is no date
function formatFilenameToDatePlace(filename) {
    const [, year, month, day, hour, minute, place] = filename.match(/^(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})\d{2}(?:-(.+))?$/) ?? [];
    if (!year) {
        return filename;
    }
    const date = `${year}-${month}-${day}`;
    const time = hour < 24 && minute < 60 ? ` ${hour}:${minute}` : '';
    return date + time + (place ? ` (${place[0].toUpperCase()}${place.slice(1)})` : '');
}
