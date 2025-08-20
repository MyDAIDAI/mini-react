import { createContainer, updateContainer } from './src/fiberReconciler';

export interface Reconciler {
	createContainer: typeof createContainer;
	updateContainer: typeof updateContainer;
}

console.log('createContainer', createContainer)
export default {
	createContainer,
	updateContainer
} as Reconciler;