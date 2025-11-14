function scrollToId(id) {
  const el = document.getElementById(id);
  if(el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

// 后续可以添加 vis-network 的知识图谱 JS 初始化