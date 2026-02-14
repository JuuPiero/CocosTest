import { _decorator, Component, Node, resources } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Test')
export class Test extends Component {
    start() {
        console.log("Hello World");
      
    }

    update(deltaTime: number) {
        
    }
}


