/**
 * サムネイルにカバーを付ける関数です。
 * @param {nodeList} thumbnails サムネイルのノードリストです。
 */
export const createCovers = thumbnails => {
  thumbnails.forEach(thumbnail => {
    const { width, height } = thumbnail.getBoundingClientRect();
    const cover = document.createElement('div');
    cover.classList.add('cover');
    cover.setAttribute('style', `width: ${width}px; height: ${height}px`);
    thumbnail.append(cover);
  });
};
