import React, { useEffect, useState } from "react";
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  BarChart, Bar
} from "recharts";
import { getSessionUserEmail } from "../utils/auth";
import { obterCursosAtivos, obterCursosConcluidos } from "../utils/userProgress";
import { cursosDB } from "../assets/cursos";
import { getCourseProgress } from "../utils/courseProgress";

export default function UserDashboard() {
  const [skills, setSkills] = useState([]);
  const [weekly, setWeekly] = useState([]);
  const [trilhas, setTrilhas] = useState([]);

  useEffect(() => {
    const email = getSessionUserEmail();
    if (!email) return;

    // Calcular habilidades baseadas nos cursos
    const cursosAtivos = obterCursosAtivos(email);
    const cursosConcluidos = obterCursosConcluidos(email);
    const todosCursos = [...cursosAtivos, ...cursosConcluidos];

    // Agrupar por tags e calcular média de progresso
    const habilidadesMap = {};
    todosCursos.forEach(curso => {
      const progress = getCourseProgress(curso.id, 0);
      curso.tags.forEach(tag => {
        if (!habilidadesMap[tag]) {
          habilidadesMap[tag] = { total: 0, count: 0 };
        }
        habilidadesMap[tag].total += progress;
        habilidadesMap[tag].count += 1;
      });
    });

    // Converter para formato do gráfico (top 5 habilidades)
    const habilidadesArray = Object.entries(habilidadesMap)
      .map(([tag, data]) => ({
        subject: tag.charAt(0).toUpperCase() + tag.slice(1),
        A: Math.round(data.total / data.count)
      }))
      .sort((a, b) => b.A - a.A)
      .slice(0, 5);

    // Se não houver habilidades, usar valores padrão baixos
    if (habilidadesArray.length === 0) {
      setSkills([
        { subject: "React", A: 0 },
        { subject: "UX Design", A: 0 },
        { subject: "Node", A: 0 },
        { subject: "Cloud", A: 0 },
        { subject: "Redes", A: 0 }
      ]);
    } else {
      // Preencher com valores padrão se necessário
      const defaultSkills = ["React", "UX Design", "Node", "Cloud", "Redes"];
      const skillsMap = {};
      habilidadesArray.forEach(s => {
        skillsMap[s.subject] = s.A;
      });
      
      const finalSkills = defaultSkills.map(subject => ({
        subject,
        A: skillsMap[subject] || 0
      }));
      setSkills(finalSkills);
    }

    // Evolução semanal (mock por enquanto - pode ser implementado com histórico)
    setWeekly([
      { name: "01/02", uv: 0 },
      { name: "08/02", uv: cursosConcluidos.length * 2 },
      { name: "15/02", uv: cursosConcluidos.length * 3 },
      { name: "22/02", uv: cursosConcluidos.length * 4 }
    ]);

    // Progresso das trilhas (baseado em tags principais)
    const trilhasMap = {};
    todosCursos.forEach(curso => {
      const progress = getCourseProgress(curso.id, 0);
      const mainTag = curso.tags[0] || "Outros";
      if (!trilhasMap[mainTag]) {
        trilhasMap[mainTag] = [];
      }
      trilhasMap[mainTag].push(progress);
    });

    const trilhasArray = Object.entries(trilhasMap)
      .map(([name, progresses]) => ({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        uv: Math.round(progresses.reduce((a, b) => a + b, 0) / progresses.length)
      }))
      .slice(0, 4);

    if (trilhasArray.length === 0) {
      setTrilhas([
        { name: "React", uv: 0 },
        { name: "UX", uv: 0 },
        { name: "Node", uv: 0 },
        { name: "Cloud", uv: 0 }
      ]);
    } else {
      setTrilhas(trilhasArray);
    }
  }, []);

  return (
    <div className="dashboard-grid">

      {/* Habilidades */}
      <div className="dashboard-item">
        <h3>Habilidades</h3>
        <RadarChart cx={150} cy={150} outerRadius={100} width={300} height={300} data={skills}>
          <PolarGrid stroke="#333" />
          <PolarAngleAxis dataKey="subject" stroke="#ccc" />
          <PolarRadiusAxis stroke="#444" />
          <Radar name="Skills" dataKey="A" stroke="#e95dff" fill="#e95dff90" />
        </RadarChart>
      </div>

      {/* Evolução semanal */}
      <div className="dashboard-item">
        <h3>Evolução semanal</h3>
        <LineChart width={350} height={300} data={weekly}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis dataKey="name" stroke="#ccc" />
          <YAxis stroke="#ccc" />
          <Line type="monotone" dataKey="uv" stroke="#43d9ad" strokeWidth={3} />
        </LineChart>
      </div>

      {/* Progresso das trilhas */}
      <div className="dashboard-item">
        <h3>Progresso das trilhas</h3>
        <BarChart width={350} height={300} data={trilhas}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis dataKey="name" stroke="#ccc" />
          <YAxis stroke="#ccc" />
          <Bar dataKey="uv" fill="#e95dff" />
        </BarChart>
      </div>

      {/* Bloco extra (pode colocar o que quiser depois) */}
      <div className="dashboard-item">
        <h3>Em breve</h3>
        <p className="muted">Novo gráfico futuro</p>
      </div>

    </div>
  );
}
