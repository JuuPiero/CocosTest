import { _decorator, CCInteger, Color, Component, instantiate, Node, Prefab, sys } from 'cc';
import { GridManager } from './GridManager';
import { LevelData } from './LevelData';
import { LevelDatabase } from './LevelDatabase';
import { ButtonColor } from './ButtonColor';
const { ccclass, property } = _decorator;

@ccclass('GameManager')
export class GameManager extends Component {

    @property({ type: GridManager })
    public grid: GridManager = null;

    @property({ type: CCInteger })
    public currentLevel: number = 0;

    @property({ type: LevelDatabase })
    public levelDatabase: LevelDatabase = null;

    @property({ type: Node })
    public listButtonContainer: Node = null;

    @property({ type: Prefab })
    public colorButtonPrefab: Prefab = null;


    @property({ type: Color })
    public target: Color = null;

    @property({ type: CCInteger })
    public changeCount: number = 0;

    @property({ type: Color })
    public currentColor: Color = null;


    public static Instance: GameManager = null;

    onLoad() {
        GameManager.Instance = this;
    }

    start() {
        // sys.localStorage.setItem("currentLevel", this.currentLevel.toString());
        this.levelDatabase = this.getComponentInChildren(LevelDatabase);
        const level = sys.localStorage.getItem("currentLevel");
        if (level) {
            this.currentLevel = parseInt(level);
        } else {
            sys.localStorage.setItem("currentLevel", this.currentLevel.toString());
        }
        console.log(`Current level: ${this.currentLevel}`);
        this.loadLevel(this.currentLevel);
        // this.grid.loadLevel(this.currentLevel);
    }

    update(deltaTime: number) {
        
    }

    loadLevel(levelIndex: number) {
        const levelData: LevelData | null = this.levelDatabase.getLevelData(levelIndex);
        if (levelData) {
            this.grid.loadLevel(levelData);
            this.changeCount = levelData.maxChanges;
            this.target = levelData.getTargetColor();
            const colors: Color[] = levelData.getColors();
            
            this.currentColor = colors[0];
            this.listButtonContainer.removeAllChildren();
            for (let i = 0; i < colors.length; i++) {
                let buttonGO: Node = instantiate(this.colorButtonPrefab);
                buttonGO.setParent(this.listButtonContainer, false);
                const buttonColor: ButtonColor = buttonGO.getComponent(ButtonColor);
                buttonColor.setColor(colors[i]);
                buttonColor.onClick = () => {
                    this.currentColor = buttonColor.color;
                }
            }

        }
    }
}


