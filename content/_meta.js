export default {
  index: {
    type: "page",
    display: "hidden",
    theme: { navbar: false, footer: false },
  },
  docs: {
    type: "page",
    title: "文档",
  },
  more: {
    title: "更多",
    type: "menu",
    items: {
      about: {
        title: "更多",
        href: "/docs/more",
      },
      contact: {
        title: "交流群",
        href: "https://qm.qq.com/cgi-bin/qm/qr?k=fteC6GcYQzcT1nnaBYDVbRWCIUkpIQrk&jump_from=webapi&authKey=GlN8HuZgPU0ze6EMYWk/8ZS5OGKtKZKxWzZjrj/NWMWEXHXVGpDrxJsmZ/feQcwp",
      },
    },
  },
  msgs: {
    type: "page",
    title: "留言板",
    href: "/docs/msgs",
  },
};
