// routes/commenti.js — Route per la risorsa Commenti
//
// Endpoint completo: /api/commenti (il prefisso è montato in server.js)
//
// ⭐ Tutte le route sono da implementare.
// Seguite lo stesso pattern dell'esempio in utenti.js e di quello che avete
// già fatto in post.js.
//
// A questo punto dovreste aver preso il ritmo! 💪

import { Router } from "express";
import { commenti, prossimoId, trovaPerId, trovaIndicePerId } from "../data/database.js";

const router = Router();

// ============================================================
// FATTO — GET /api/commenti — Lista tutti i commenti
// ============================================================
// Deve supportare un filtro opzionale: /api/commenti?postId=4
// Se postId è presente, restituisce solo i commenti di quel post.
// Se non è presente, restituisce tutti i commenti.
//
// Stessa logica del filtro userId nei post.

router.get("/", (req, res) => {
    const { postId } = req.query;

    if (postId) {
        const filtrati = commenti.filter(c => c.postId === parseInt(postId));
        return res.json(filtrati);
    }

    res.json(commenti);
});

// ============================================================
// FATTO — GET /api/commenti/:id — Singolo commento
// ============================================================

router.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const commento = trovaPerId(commenti, id);

    if (!commento) {
        return res.status(404).json({ errore: `Commento con id ${id} non trovato` });
    }

    res.json(commento);
});

// ============================================================
// FATTO — POST /api/commenti — Crea un nuovo commento
// ============================================================
// Campi obbligatori nel body: "postId", "nome", "email", "corpo"
//
// Esempio di richiesta:
//   POST http://localhost:3000/api/commenti
//   Body: {
//       "postId": 2,
//       "nome": "Bowser Neri",
//       "email": "bowser@email.com",
//       "corpo": "Anche io voglio imparare Node.js!"
//   }

router.post("/", (req, res) => {
    const { postId, nome, email, corpo } = req.body;

    if (!postId || !nome || !email || !corpo) {
        return res.status(400).json({ errore: "I campi postId, nome, email e corpo sono obbligatori" });
    }

    const nuovoCommento = { id: prossimoId("commenti"), postId, nome, email, corpo };
    commenti.push(nuovoCommento);
    res.status(201).json(nuovoCommento);
});

// ============================================================
// FATTO — PUT /api/commenti/:id — Sostituisce un commento
// ============================================================
// Campi obbligatori nel body: "postId", "nome", "email", "corpo"

router.put("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const indice = trovaIndicePerId(commenti, id);

    if (indice === -1) {
        return res.status(404).json({ errore: `Commento con id ${id} non trovato` });
    }

    const { postId, nome, email, corpo } = req.body;

    if (!postId || !nome || !email || !corpo) {
        return res.status(400).json({ errore: "I campi postId, nome, email e corpo sono obbligatori" });
    }

    commenti[indice] = { id, postId, nome, email, corpo };
    res.json(commenti[indice]);
});

// ============================================================
// FATTO — PATCH /api/commenti/:id — Aggiorna parzialmente
// ============================================================
// Accetta uno o più campi: "postId", "nome", "email", "corpo"

router.patch("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const commento = trovaPerId(commenti, id);

    if (!commento) {
        return res.status(404).json({ errore: `Commento con id ${id} non trovato` });
    }

    const { postId, nome, email, corpo } = req.body;
    if (postId !== undefined) commento.postId = postId;
    if (nome !== undefined) commento.nome = nome;
    if (email !== undefined) commento.email = email;
    if (corpo !== undefined) commento.corpo = corpo;

    res.json(commento);
});

// ============================================================
// FATTO — DELETE /api/commenti/:id — Elimina un commento
// ============================================================

router.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const indice = trovaIndicePerId(commenti, id);

    if (indice === -1) {
        return res.status(404).json({ errore: `Commento con id ${id} non trovato` });
    }

    const [rimosso] = commenti.splice(indice, 1);
    res.json({ messaggio: "Commento eliminato", commento: rimosso });
});

export default router;
