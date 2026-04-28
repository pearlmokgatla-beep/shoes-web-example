const dome = document.querySelector<HTMLDivElement>('#zombie-dome')!;

const TOTAL = 100;
const circles: Circle[] = [];

for (let i = 0; i < TOTAL; i++) {
    const isZombie = Math.random() < 0.1;
    const isMedic = !isZombie && Math.random() < 0.05;

    const c = new Circle(
        Math.random() * 600,
        Math.random() * 600,
        isZombie,
        isMedic
    );

    circles.push(c);
    dome.appendChild(c.div);
}

setInterval(() => {

    circles.forEach(c => c.move());

    for (let i = 0; i < circles.length; i++) {
        for (let j = i + 1; j < circles.length; j++) {

            circles[i].infect(circles[j]);
            circles[j].infect(circles[i]);

            circles[i].cure(circles[j]);
            circles[j].cure(circles[i]);
        }
    }
    circles.forEach(c => c.draw());
}, 25);