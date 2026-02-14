import { _decorator, CCInteger, Color, Component, instantiate, Layout, log, math, Node, Prefab, UITransform, Vec2 } from 'cc';
import { Cell } from './Cell';
import { LevelData } from './LevelData';
import { ColorUltils } from './ColorUltils';
import { GameManager } from './GameManager';
import { delay } from './ultils';
const { ccclass, property } = _decorator;

@ccclass('GridManager')
export class GridManager extends Component {

    @property({ type: Cell })
    public allCells: Cell[] = [];

    @property({ type: Map })
    public cells = new Map<Vec2, Cell>();


    @property({ type: Prefab })
    public cellPrefab: Prefab = null;

    // @property({ type: math.Size, readonly: true })
    public gridSize: math.Size;

    private _layout: Layout = null;
    // @property({ type: CCInteger })
    private cellSize: number = 0;

    @property({ type: CCInteger })
    public columns: number = 0;
    @property({ type: CCInteger })
    public rows: number = 0;

    // public onFill: any;

    protected start(): void {
        this._layout = this.getComponent(Layout)
        this.gridSize = this.getComponent(UITransform).contentSize
        this.node.removeAllChildren();
        // this.cellSize = this._layout.cellSize.width;



    }



    setUp() {
        const totalSpacingX = (this.columns - 1) * this._layout.spacingX;
        const totalSpacingY = (this.rows - 1) * this._layout.spacingY;

        const cellX = (this.gridSize.x - totalSpacingX) / this.columns;
        const cellY = (this.gridSize.y - totalSpacingY) / this.rows;

        if (cellX < cellY) {
            this.cellSize = cellX;
            const totalHeight = this.cellSize * this.rows + totalSpacingY;
            const offset = this.gridSize.y - totalHeight;
            if (offset > 0) {
                this._layout.paddingTop = Math.floor(offset / 2);
                this._layout.paddingBottom = Math.floor(offset / 2);
                this._layout.paddingLeft = 0;
                this._layout.paddingRight = 0;
            }
        }
        else {
            this.cellSize = cellY;
            const totalWidth = this.cellSize * this.columns + totalSpacingX;
            const offset = this.gridSize.x - totalWidth;
            if (offset > 0) {
                this._layout.paddingLeft = Math.floor(offset / 2);
                this._layout.paddingRight = Math.floor(offset / 2);

                this._layout.paddingTop = 0;
                this._layout.paddingBottom = 0;
            }
        }
        this._layout.cellSize = new math.Size(this.cellSize, this.cellSize);
    }

    public loadLevel(levelData: LevelData) {
        this.columns = levelData.columns;
        this.rows = levelData.rows;


        this.setUp();
        for (let y = 0; y < this.rows; ++y) {
            for (let x = 0; x < this.columns; ++x) {
                let cellGO: Node = instantiate(this.cellPrefab);
                cellGO.setParent(this.node, false);
                cellGO.name = `Cell_${x}_${y}`;
                const cell: Cell = cellGO.getComponent(Cell);
                cell.position = new Vec2(x, y);
                cell.onClick = async () => {
                    // console.log(`Cell clicked: ${cell.position.x}, ${cell.position.y}`);
                    // if (cell.canChange && !this.isFilling)
                    {
                        await this.ChangeColor(cell.position.x, cell.position.y, GameManager.Instance.currentColor);
                        // GameManager.Instance.changeCount--;
                        // console.log(`Change count: ${GameManager.Instance.changeCount}`);
                    }
                }
                cell.canChange = true;
                // console.log(levelData.getColorAt(new Vec2(x, y)));
                cell.setColor(levelData.getColorAt(new Vec2(x, y)))
                const cellValue: number = levelData.getValueAt(x, y);
                if (cellValue == -1) {
                    cell.canChange = false;
                }
                this.allCells.push(cell);
                this.cells.set(cell.position, cell);
            }
        }
    }

    public getCell(x: number, y: number): Cell {
        return this.allCells.find(cell => cell.position.x == x && cell.position.y == y);
    }

    @property({ type: Boolean })
    public isFilling = true;

    private directions: Vec2[] = [
        new Vec2(-1, 0),
        new Vec2(1, 0),
        new Vec2(0, -1),
        new Vec2(0, 1),
    ];

    public async ChangeColor(x: number, y: number, colorTochange: Color): Promise<void> {
        let targetCell = this.getCell(x, y);
        let prevColor: Color = targetCell.color;

        const queue: Vec2[] = [];
        queue.push(targetCell.position);

        const visited: Set<string> = new Set<string>();

        this.isFilling = true;

        while (queue.length > 0) {
            let position = queue.shift()!;

            if (visited.has(`${position.x},${position.y}`)) continue;
            visited.add(`${position.x},${position.y}`);

            let cell = this.getCell(position.x, position.y);

            if (cell && ColorUltils.isSameColor(cell.color, prevColor)) {
                cell.setColor(colorTochange);
                await delay(0.06); // 👈 delay từng ô
            }

            for (let i = 0; i < this.directions.length; i++) {
                let dir = this.directions[i];
                let newPos = new Vec2(position.x + dir.x, position.y + dir.y);

                if (newPos.x >= 0 && newPos.x < this.columns &&
                    newPos.y >= 0 && newPos.y < this.rows &&
                    !visited.has(`${newPos.x},${newPos.y}`) &&
                    ColorUltils.isSameColor(this.getCell(newPos.x, newPos.y).color, prevColor)
                ) {
                    queue.push(newPos);
                }
            }
        }

        this.isFilling = false;
    }

}


