class Circle {
    #x: number;
    #y: number;
    dx: number;
    dy: number;
    isZombie: boolean;
    isMedic: boolean;
    div: HTMLDivElement;

    constructor(x: number, y: number, isZombie=false, isMedic=false) {
        this.#x = x;
        this.#y = y;
        this.dx = (Math.random() - 0.5) * 4;
        this.dy = (Math.random() - 0.5) * 4;
        this.isZombie = isZombie;
        this.isMedic = isMedic;

        this.div = document.createElement('div');
        this.div.classList.add('circle');

        this.updateColor();
        this.draw();
    }

    updateColor() {
        this.div.classList.remove('human', 'zombie', 'medic');

        if (this.isMedic) {
            this.div.classList.add('medic');
        } else if (this.isZombie) {
            this.div.classList.add('zombie');
        } else {
            this.div.classList.add('human');
        }
    }

    move() {
        this.#x += this.dx;
        this.#y += this.dy;

        // bounce off walls
        if (this.#x < 0 || this.#x > 590) this.dx *= -1;
        if (this.#y < 0 || this.#y > 590) this.dy *= -1;
    }

    draw() {
        this.div.style.left = this.#x + 'px';
        this.div.style.top = this.#y + 'px';
    }

    distance(other: Circle): number {
        return Math.sqrt((this.#x - other.#x)**2 + (this.#y - other.#y)**2);
    }

    infect(other: Circle) {
        if (this.isZombie && !other.isZombie && !other.isMedic) {
            if (this.distance(other) < 15) {
                other.isZombie = true;
                other.updateColor();
            }
        }
    }

    cure(other: Circle) {
        if (this.isMedic && other.isZombie) {
            if (this.distance(other) < 15) {
                other.isZombie = false;
                other.updateColor();
            }
        }
    }
}