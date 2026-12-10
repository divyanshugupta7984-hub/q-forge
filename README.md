# q-forge
That's a bell state bar https://divyanshugupta7984-hub.github.io/q-forge/ (Screenshot_2026-12-10-17-43-41-057_com.android.chrome-edit.jpg)
[Grover and QFT demos](https://divyanshugupta7984-hub.github.io/q-forge/demos.html)
# Q-Forge ⚛️

**A quantum computing playground that runs entirely in your browser.**
No install. No server. No tracking. Type `bell state` and watch the qubits entangle.

**[▶ Try it live](https://divyanshugupta7984-hub.github.io/q-forge/)** · **[Grover and QFT demos](https://divyanshugupta7984-hub.github.io/q-forge/demos.html)**

![Q-Forge Bell state](Screenshot_2026-12-10-17-43-41-057_com.android.chrome-edit.jpg)

## Features

- **Circuit builder:** tap to place H, X, Z and CNOT gates on 3 qubits (up to 7 steps)
- **Plain-English copilot:** type `ghz state` or `h on q0, then cnot q0 q1` and the circuit builds itself. It uses simple local rules, so there is no AI server or API key
- **Bloch spheres:** see each qubit's state live, and watch entangled qubits shrink to the center
- **Grover search demo:** find a hidden item among 8 in about 2 steps, and see what happens when you take too many
- **QFT demo:** watch the qubits rotate at 1×, 2× and 4× speed as you change the input
- **Share by link:** the circuit is stored in the URL, so a link carries the whole circuit
- **Installable and offline:** works as an app on Android, Windows and Chromebook

## Try these in the copilot box

| Type this | What happens |
|---|---|
| `bell state` | Two qubits become entangled |
| `ghz state` | Three qubits become entangled |
| `superposition` | H on every qubit |
| `flip q1` | X gate on qubit 1 |
| `h on q0, then cnot q0 q2` | Chain several steps |
| `clear` | Start over |

## How it works

| File | Purpose |
|---|---|
| `quantum.js` | A small statevector quantum simulator (H, X, Z, RY, CNOT) |
| `copilot.js` | Rule-based text-to-circuit parser |
| `bloch.js` | Bloch vector math and drawing |
| `index.html` | Circuit builder |
| `demos.html` | Grover and QFT demos |
| `sw.js`, `manifest.json` | Offline app support |

Everything runs on your device. There is no backend and no network request except loading these files.

## Run locally

```
python -m http.server
```

Then open `http://localhost:8000`. (Browsers block JavaScript modules when a page is opened as a plain file.)

## Roadmap

- [ ] More qubits
- [ ] Save your circuits on the device
- [ ] More copilot commands (teleportation, random bit)

## Contributing

Ideas and pull requests are welcome. Look for issues labeled `good first issue`.

## License

MIT
