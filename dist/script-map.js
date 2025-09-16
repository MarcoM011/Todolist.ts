// CLASSE Job che implementa IJob
export class Job {
    constructor(id, text) {
        this.id = id;
        this.text = text;
    }
}
// CLASSE Auto che implementa IAuto
export class Auto {
    constructor(id, name, jobs = []) {
        this.id = id;
        this.name = name;
        this.jobs = jobs;
    }
}
// CLASSE PRINCIPALE
export class AutoAppMap {
    constructor() {
        this.autos = new Map();
        this.autosList = document.getElementById("autos-list");
        this.autosTableBody = document.querySelector("#autos-table tbody");
        this.addAutoBtn = document.getElementById("add-auto-btn");
        this.autoInput = document.getElementById("auto-input");
        // Map iniziale
        this.autos = new Map([
            [1, new Auto(1, "Fiat Panda - AB123CD", [
                    new Job(11, "Cambio olio"),
                    new Job(12, "Controllo freni"),
                ])],
            [2, new Auto(2, "Volkswagen Golf - EF456GH", [
                    new Job(21, "Sostituzione gomme"),
                ])],
            [3, new Auto(3, "Ford Fiesta - IJ789KL", [
                    new Job(31, "Revisione completa"),
                    new Job(32, "Pulizia interni"),
                ])],
            [4, new Auto(4, "BMW Serie 3 - MN012OP", [
                    new Job(41, "Diagnosi elettronica"),
                ])],
        ]);
        this.initEvents();
    }
    initEvents() {
        if (this.addAutoBtn && this.autoInput) {
            this.addAutoBtn.addEventListener("click", () => {
                const name = this.autoInput.value.trim();
                if (name === "")
                    return;
                const id = Date.now();
                this.autos.set(id, new Auto(id, name));
                this.autoInput.value = "";
                this.render();
            });
        }
    }
    renderCards() {
        if (!this.autosList)
            return;
        this.autosList.innerHTML = "";
        this.autos.forEach(auto => {
            const autoCard = document.createElement("div");
            autoCard.className = "auto-card";
            // Header
            const header = document.createElement("div");
            header.className = "auto-header";
            const h2 = document.createElement("h2");
            h2.textContent = auto.name;
            const delBtn = document.createElement("button");
            delBtn.className = "btn-delete-auto";
            delBtn.textContent = "✖";
            delBtn.addEventListener("click", () => {
                this.autos.delete(auto.id);
                this.render();
            });
            header.appendChild(h2);
            header.appendChild(delBtn);
            autoCard.appendChild(header);
            // Jobs
            const jobsDiv = document.createElement("div");
            jobsDiv.className = "jobs";
            auto.jobs.forEach(job => {
                const jobItem = document.createElement("div");
                jobItem.className = "job-item";
                const jobText = document.createElement("span");
                jobText.textContent = job.text;
                const btnEdit = document.createElement("button");
                btnEdit.textContent = "✎";
                btnEdit.addEventListener("click", () => {
                    const newText = prompt("Modifica lavoro:", job.text);
                    if (newText && newText.trim() !== "") {
                        job.text = newText.trim();
                        this.render();
                    }
                });
                const btnDelete = document.createElement("button");
                btnDelete.textContent = "🗑";
                btnDelete.addEventListener("click", () => {
                    auto.jobs = auto.jobs.filter(j => j.id !== job.id);
                    this.render();
                });
                jobItem.appendChild(jobText);
                jobItem.appendChild(btnEdit);
                jobItem.appendChild(btnDelete);
                jobsDiv.appendChild(jobItem);
            });
            autoCard.appendChild(jobsDiv);
            // Add Job
            const jobAddSection = document.createElement("div");
            jobAddSection.className = "job-add-section";
            const jobInput = document.createElement("input");
            jobInput.type = "text";
            jobInput.placeholder = "Nuovo lavoro da fare";
            const jobAddBtn = document.createElement("button");
            jobAddBtn.textContent = "Aggiungi";
            jobAddBtn.addEventListener("click", () => {
                const text = jobInput.value.trim();
                if (text === "")
                    return;
                auto.jobs.push(new Job(Date.now() + Math.random(), text));
                jobInput.value = "";
                this.render();
            });
            jobAddSection.appendChild(jobInput);
            jobAddSection.appendChild(jobAddBtn);
            autoCard.appendChild(jobAddSection);
            this.autosList.appendChild(autoCard);
        });
    }
    renderTable() {
        if (!this.autosTableBody)
            return;
        this.autosTableBody.innerHTML = "";
        this.autos.forEach(auto => {
            const tr = document.createElement("tr");
            const tdAuto = document.createElement("td");
            tdAuto.textContent = auto.name;
            const tdJobs = document.createElement("td");
            tdJobs.textContent =
                auto.jobs.map(j => j.text).join(", ") || "Nessun lavoro";
            tr.appendChild(tdAuto);
            tr.appendChild(tdJobs);
            this.autosTableBody.appendChild(tr);
        });
    }
    render() {
        this.renderCards();
        this.renderTable();
    }
}
