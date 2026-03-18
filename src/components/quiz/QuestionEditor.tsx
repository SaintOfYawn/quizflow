import { useState } from "react"
import { Plus, Trash2, Image, CheckSquare, Square } from "lucide-react"
import type { Question, QuestionType } from "../../types/quiz"

interface QuestionEditorProps {
  onAdd: (question: Question) => void
}

const typeLabels: Record<QuestionType, string> = {
  single: "Одиночный выбор",
  multi: "Множественный выбор",
  image: "С изображением",
}

export default function QuestionEditor({ onAdd }: QuestionEditorProps) {
  const [title, setTitle] = useState("")
  const [subtitle, setSubtitle] = useState("")
  const [type, setType] = useState<QuestionType>("single")
  const [options, setOptions] = useState(["", "", "", ""])
  const [correct, setCorrect] = useState<number[]>([])
  const [points, setPoints] = useState(100)
  const [time, setTime] = useState(20)
  const [imageUrl, setImageUrl] = useState("")

  const updateOption = (index: number, value: string) => {
    setOptions((prev) => prev.map((item, i) => (i === index ? value : item)))
  }

  const toggleCorrect = (index: number) => {
    if (type === "single" || type === "image") {
      setCorrect([index])
    } else {
      setCorrect((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      )
    }
  }

  const reset = () => {
    setTitle("")
    setSubtitle("")
    setOptions(["", "", "", ""])
    setCorrect([])
    setPoints(100)
    setTime(20)
    setImageUrl("")
  }

  const canSubmit = title.trim() && options.every((o) => o.trim()) && correct.length > 0

  const submit = () => {
    if (!canSubmit) return
    onAdd({
      id: crypto.randomUUID(),
      type,
      title,
      subtitle: subtitle || (type === "multi" ? "Можно выбрать несколько" : "Один правильный ответ"),
      options,
      correct,
      points,
      time,
      ...(type === "image" && imageUrl ? { image: imageUrl } : {}),
    })
    reset()
  }

  return (
    <div className="editor-card">
      <h3>Добавить вопрос</h3>

      {/* Type selector */}
      <label className="field">
        <span className="field__label">Тип вопроса</span>
        <select
          className="field__input"
          value={type}
          onChange={(e) => { setType(e.target.value as QuestionType); setCorrect([]) }}
          style={{ cursor: "pointer" }}
        >
          {(Object.keys(typeLabels) as QuestionType[]).map((t) => (
            <option key={t} value={t}>{typeLabels[t]}</option>
          ))}
        </select>
      </label>

      {/* Question text */}
      <input
        className="field__input"
        placeholder="Текст вопроса"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className="field__input"
        placeholder="Подзаголовок (необязательно)"
        value={subtitle}
        onChange={(e) => setSubtitle(e.target.value)}
      />

      {/* Image URL for image type */}
      {type === "image" && (
        <label className="field">
          <span className="field__label">
            <Image size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: 4 }} />
            URL изображения
          </span>
          <input
            className="field__input"
            placeholder="https://example.com/image.jpg"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </label>
      )}

      {/* Options with correct answer selection */}
      <div style={{ display: "grid", gap: 8 }}>
        <span className="field__label">Варианты ответов (нажмите для выбора правильных)</span>
        <div className="editor-grid">
          {options.map((option, index) => (
            <div key={index} style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button
                type="button"
                onClick={() => toggleCorrect(index)}
                style={{
                  background: "none", border: "none", padding: 2, cursor: "pointer",
                  color: correct.includes(index) ? "var(--accent)" : "var(--muted)",
                  flexShrink: 0,
                }}
                title={correct.includes(index) ? "Правильный ответ" : "Отметить как правильный"}
              >
                {correct.includes(index) ? <CheckSquare size={20} /> : <Square size={20} />}
              </button>
              <input
                className="field__input"
                placeholder={`Вариант ${index + 1}`}
                value={option}
                onChange={(e) => updateOption(index, e.target.value)}
                style={{
                  borderColor: correct.includes(index) ? "var(--accent)" : undefined,
                  background: correct.includes(index) ? "var(--accent-light)" : undefined,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Points and time */}
      <div className="editor-grid">
        <label className="field">
          <span className="field__label">Очки</span>
          <input
            className="field__input"
            type="number"
            min={10}
            max={1000}
            step={10}
            value={points}
            onChange={(e) => setPoints(Number(e.target.value))}
          />
        </label>
        <label className="field">
          <span className="field__label">Время (сек)</span>
          <input
            className="field__input"
            type="number"
            min={5}
            max={120}
            step={5}
            value={time}
            onChange={(e) => setTime(Number(e.target.value))}
          />
        </label>
      </div>

      {/* Actions */}
      <div className="row-between">
        <button className="ghost-btn" type="button" onClick={reset}>
          <Trash2 size={15} /> Очистить
        </button>
        <button
          className="primary-btn"
          type="button"
          onClick={submit}
          style={{ opacity: canSubmit ? 1 : 0.5, pointerEvents: canSubmit ? "auto" : "none" }}
        >
          <Plus size={15} /> Добавить
        </button>
      </div>
    </div>
  )
}
