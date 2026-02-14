import { _decorator, CCFloat, Collider2D, Component, Contact2DType, EventKeyboard, input, Input, IPhysics2DContact, KeyCode, Node, RigidBody2D, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Plane')
export class Plane extends Component {

    @property({
        type: RigidBody2D
    })
    public body: RigidBody2D = null;

    @property({
        type: CCFloat 
    })
    public flyForce: number = 20;

    private collider: Collider2D = null;

    onLoad () {
        input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        this.collider = this.getComponent(Collider2D);
        if (this.collider) {
            this.collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
            // this.collider.on(Contact2DType.END_CONTACT, this.onEndContact, this);
        }
    }

    fly() {
        this.body.linearVelocity = new Vec2(0, this.flyForce);
    }

    onKeyDown (event: EventKeyboard) {
        switch(event.keyCode) {
            case KeyCode.SPACE:
                console.log("Space key is pressed.");
                this.fly();
                break;
        }
    }

    onBeginContact (selfCollider: Collider2D, otherCollider: Collider2D, contact: IPhysics2DContact | null) {
        // will be called once when two colliders begin to contact
        // console.log('onBeginContact');
        if(otherCollider.node.name === 'Tower') {
            console.log('Plane has touched the tower.');
        }
    }
}


