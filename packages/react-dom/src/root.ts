import { createContainer, updateContainer } from "@packages/react-reconciler/src/fiberReconciler";

export function createRoot(container) {
  console.log("createRoot", container);

  const root = createContainer(container);
  // const root = containerToRoot.get(container);
  // if (!root) {
  //   root = createContainer(container);
  //   containerToRoot.set(container, root);
  // } else {
  //   throw "你在之前已经传递给createRoot()的container上调用了ReactDOM.createRoot()";
  // }
  return {
    render(element) {
      console.log("element", element);

      // if (containerToRoot.get(container) !== root) {
      //   throw "不能更新一个卸载的root.";
      // }
      // clearContainerDOM(container);
      // initEvent(container, "click");
      return updateContainer(element, root);
    },
    // unmount() {
    //   containerToRoot.delete(container);
    //   return updateContainer(null, root);
    // },
  };
}
