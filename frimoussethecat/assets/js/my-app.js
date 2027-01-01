// index.html: replace the small avatar and thumbnails with the full size pictures
function initIndexPage() {

    $('img#test0').each(function () {
        $(this).attr('src', './content/avatar-512.jpg');
    });

    $('.fs-posts .fs-post img').each(function () {
        let oldSrc = $(this).attr('src')
        let newSrc = oldSrc
            .replace('.64.jpg', '.jpg')
            .replace('/content/thumbnails/', '/content/posts/');
        $(this).attr('src', newSrc);
    });
}

// post.html: show the picture and the date of the post given in the address (?post=...)
function initPostPage() {

    const paramValue = new URL(window.location).searchParams.get('post');
    if (paramValue) {
        $('#post-img').attr('src', `./content/posts/${paramValue}.jpg`);
        $('#post-title').text(formatFilenameToDatePlace(paramValue));
    }
}

// 20220212_005832-compressed => 2022-02-12 00:58
// 20220212_005832-Nantes => 2022-02-12 00:58 (Nantes)
// date only if the time is not valid, the name if there is no date
function formatFilenameToDatePlace(filename) {
    const name = filename.replace('-compressed', '');
    const [, year, month, day, hour, minute, place] = name.match(/^(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})\d{2}(?:-(.+))?$/) ?? [];
    if (!year) {
        return name;
    }
    const date = `${year}-${month}-${day}`;
    const time = hour < 24 && minute < 60 ? ` ${hour}:${minute}` : '';
    return date + time + (place ? ` (${place})` : '');
}
