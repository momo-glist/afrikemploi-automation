import "dotenv/config";
import xlsx from "xlsx";
import { createClient } from "@supabase/supabase-js";
import axios from "axios";
import bcrypt from "bcrypt";

// ------------------ CONFIG SUPABASE ------------------
const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

// ------------------ CONFIG GEMMA / OLLAMA ------------------
const OLLAMA_URL = "http://localhost:11434";
const MODEL_NAME = "gemma3:1b";

// ------------------ TYPES ------------------
interface EmployeeRow {
  Nom: string;
  Matricule: string;
  Zone: string;
}

interface CreatedEmployee {
  Nom: string;
  Matricule: string;
  Zone: string;
  role: string;
  passwordHash: string;
}

// ------------------ UTILITAIRES ------------------

// Générer un mot de passe via Gemma3:1b
async function generatePasswordAI(name: string): Promise<string> {
  try {
    const prompt = `Génère un mot de passe sécurisé pour un employé nommé "${name}". 6-8 caractères, lettres et chiffres.`;
    const response = await axios.post(
      `${OLLAMA_URL}/api/generate`,
      { model: MODEL_NAME, prompt, max_tokens: 20 },
      { headers: { "Content-Type": "application/json" } },
    );

    return response.data?.completion?.trim() || "Password123!";
  } catch (err) {
    console.error("Erreur génération mot de passe AI :", err);
    return "Password123!";
  }
}

// Créer un employé dans Supabase avec mot de passe haché
async function createEmployee(row: EmployeeRow, role: string = "employee") {
  const { Nom, Matricule, Zone } = row;

  if (!Nom || !Matricule || !Zone) {
    console.warn("Données incomplètes pour :", row);
    return;
  }

  const { data: existing } = await supabase
    .from("employees")
    .select("id")
    .eq("matricule", Matricule)
    .single();

  if (existing) {
    console.log(`Employé déjà existant : ${Nom} (${Matricule})`);
    return;
  }

  // Générer mot de passe
  const plainPassword = await generatePasswordAI(Nom);
  const passwordHash = await bcrypt.hash(plainPassword, 10);

  const { error } = await supabase.from("employees").insert([
    {
      name: Nom,
      matricule: Matricule,
      zone: Zone,
      role: "Employé",
      password_hash: passwordHash,
    },
  ]);

  if (error) console.error("Erreur création employé :", Nom, error);
  else
    console.log(
      "Employé créé :",
      Nom,
      "| Mot de passe généré (haché en DB)",
    );
}

// ------------------ MAIN ------------------
async function main() {
  const workbook = xlsx.readFile("employes.xlsx");
  const sheetName = workbook.SheetNames[0];
  if (!sheetName)
    throw new Error("Le fichier Excel ne contient aucune feuille.");

  const sheet = workbook.Sheets[sheetName];
  if (!sheet)
    throw new Error(
      `La feuille "${sheetName}" est introuvable dans le fichier Excel.`,
    );

  const rows: EmployeeRow[] = xlsx.utils.sheet_to_json<EmployeeRow>(sheet);

  for (const row of rows) {
    await createEmployee(row); // role par défaut 'employee'
  }

  console.log("Tous les employés du fichier ont été créés avec succès !");
}

main();
