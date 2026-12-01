let ball = document.querySelector('.ball');
let screen = document.querySelector('.screen');
let button = document.querySelector('.start');
let x = 100;
let y = 100;
let speedX = 4;
let speedY = 3;
let playing = false;
let kick, snare, hihat, clap;

async function startMusic() {
    button.disabled = true;
    try {
        await Tone.start();
        if (!kick) {
            kick = new Tone.MembraneSynth().toDestination();
            snare = new Tone.NoiseSynth({envelope: {attack: 0.001, decay: 0.15, sustain: 0}}).toDestination();
            hihat = new Tone.MetalSynth({envelope: {attack: 0.001, decay: 0.08, release: 0.01}}).toDestination();
            clap = new Tone.NoiseSynth({noise: {type: 'pink'}, envelope: {attack: 0.001, decay: 0.08, sustain: 0}}).toDestination();
            kick.volume.value = -8;
            snare.volume.value = -14;
            hihat.volume.value = -22;
            clap.volume.value = -14;
        }
        playing = !playing;
        button.textContent = playing ? 'STOP' : 'START';
    } catch (error) {
        console.error(error);
        button.textContent = 'RETRY';
    } finally {
        button.disabled = false;
    }
}
button.addEventListener('click', startMusic);

function moveBall() {
    if (playing) {
        x += speedX;
        y += speedY;
        let maxX = Math.max(0, screen.clientWidth - ball.offsetWidth);
        let maxY = Math.max(0, screen.clientHeight - ball.offsetHeight);
        if (x <= 0) {
            x = 0;
            speedX = Math.abs(speedX);
            snare.triggerAttackRelease('16n');
            ball.style.backgroundColor = 'lightgreen';
        } else if (x >= maxX) {
            x = maxX;
            speedX = -Math.abs(speedX);
            clap.triggerAttackRelease('16n');
            ball.style.backgroundColor = 'khaki';
        }
        if (y <= 0) {
            y = 0;
            speedY = Math.abs(speedY);
            hihat.triggerAttackRelease('32n');
            ball.style.backgroundColor = 'lightpink';
        } else if (y >= maxY) {
            y = maxY;
            speedY = -Math.abs(speedY);
            kick.triggerAttackRelease('C2', '8n');
            ball.style.backgroundColor = 'lightblue';
        }
        ball.style.left = x + 'px';
        ball.style.top = y + 'px';
    }
    requestAnimationFrame(moveBall);
}
moveBall();
screen.addEventListener('click', function () {
    speedX = -speedX;
    speedY = (Math.random() < 0.5 ? -1 : 1) * (1 + Math.random() * 3);
});
