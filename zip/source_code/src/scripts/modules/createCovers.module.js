/**
 * サムネイルにカバーを付ける関数です。
 * @param {nodeList} thumbnails サムネイルのノードリストです。
 */
export const createCovers = thumbnails => {
  thumbnails.forEach(thumbnail => {
    const cover = document.createElement('div');
    cover.classList.add('cover');
    thumbnail.append(cover);
  });
};
