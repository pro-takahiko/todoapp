const onClickAdd = () => {
  // テキストボックスの値を取得して初期化
  const inputText = document.getElementById("add-text").value;
  document.getElementById("add-text").value = "";

  // li生成
  const li = document.createElement("li");

  // div生成
  const div = document.createElement("div");
  div.className = "list-row";

  // p生成
  const p = document.createElement("p");
  p.className = "todo-item";
  p.innerText = inputText;

  // button（完了）生成
  const completeButton = document.createElement("button");
  completeButton.innerText = "完了";
  completeButton.addEventListener("click", () => {
    // 押された完了ボタンの親タグ(li)を未完了リストから削除
    const moveTarget = completeButton.closest("li");
    document.getElementById("incomplete-list").removeChild(moveTarget);
    
    // 完了ボタンと削除ボタンを削除
    completeButton.nextElementSibling.remove(); // 削除ボタンを削除
    completeButton.remove(); // 完了ボタンを削除
    
    // 戻るボタン生成
    const backButton = document.createElement("button");
    backButton.innerText = "戻す";
    moveTarget.firstElementChild.appendChild(backButton);
    backButton.addEventListener("click", () => {
      // todoリストの内容を取得し、未完了リストに追加
      const todoText = backButton.previousElementSibling.innerText;
      // 完了リストから削除
      const backTarget = backButton.closest("li");
      document.getElementById("complete-list").removeChild(backTarget);
      // 未完了リストに追加
      createIncompleteList(todoText);
    });
    
    // 完了リストに追加
    document.getElementById("complete-list").appendChild(moveTarget);
  });

  // button（削除）生成
  const deleteButton = document.createElement("button");
  deleteButton.innerText = "削除";
  deleteButton.addEventListener("click", () => {
    // 押された削除ボタンの親タグ(li)を未完了リストから削除
    const deleteTarget = deleteButton.closest("li");
    document.getElementById("incomplete-list").removeChild(deleteTarget);
  });
  
  // liタグの子要素に各要素を設定
  div.appendChild(p);
  div.appendChild(completeButton);
  div.appendChild(deleteButton);
  li.appendChild(div);

  // 未完了リストに追加
  document.getElementById("incomplete-list").appendChild(li);


}

// 未完了リストに追加する関数
const createIncompleteList = (text) => {
  // li生成
  const li = document.createElement("li");

  // div生成
  const div = document.createElement("div");
  div.className = "list-row";

  // p生成
  const p = document.createElement("p");
  p.className = "todo-item";
  p.innerText = text;

  // button（完了）生成
  const completeButton = document.createElement("button");
  completeButton.innerText = "完了";
  completeButton.addEventListener("click", () => {
    // 押された完了ボタンの親タグ(li)を未完了リストから削除
    const moveTarget = completeButton.closest("li");
    document.getElementById("incomplete-list").removeChild(moveTarget);
    
    // 完了ボタンと削除ボタンを削除
    completeButton.nextElementSibling.remove(); // 削除ボタンを削除
    completeButton.remove(); // 完了ボタンを削除
    
    // 戻るボタン生成
    const backButton = document.createElement("button");
    backButton.innerText = "戻す";
    moveTarget.firstElementChild.appendChild(backButton);
    backButton.addEventListener("click", () => {
      // todoリストの内容を取得し、未完了リストに追加
      const todoText = backButton.previousElementSibling.innerText;
      // 完了リストから削除
      const backTarget = backButton.closest("li");
      document.getElementById("complete-list").removeChild(backTarget);
      // 未完了リストに追加
      createIncompleteList(todoText);
    });
    
    // 完了リストに追加
    document.getElementById("complete-list").appendChild(moveTarget);
  });

  // button（削除）生成
  const deleteButton = document.createElement("button");
  deleteButton.innerText = "削除";
  deleteButton.addEventListener("click", () => {
    // 押された削除ボタンの親タグ(li)を未完了リストから削除
    const deleteTarget = deleteButton.closest("li");
    document.getElementById("incomplete-list").removeChild(deleteTarget);
  });
  
  // liタグの子要素に各要素を設定
  div.appendChild(p);
  div.appendChild(completeButton);
  div.appendChild(deleteButton);
  li.appendChild(div);

  // 未完了リストに追加
  document.getElementById("incomplete-list").appendChild(li);
};

document.getElementById("add-button").addEventListener("click", onClickAdd);