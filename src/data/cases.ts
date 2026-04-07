import type { DecisionCase } from '@/types';

export const CASES: DecisionCase[] = [
  {
    id: 'CASE-001', scenario: 'Транзакция высокого риска в зоне санкций',
    input_data: 'Сумма: $15,000 | Локация: High-Risk | Пользователь: New',
    engine_decision: 'REJECT', engine_reason: 'Нарушение правила COMP-04 (Sanction Filter)',
    ai_decision: 'APPROVE', ai_reason: 'По паттернам поведения — легитимная покупка ПО',
    hybrid_result: 'REJECT', conflict: true, resolution: 'Hard Rule Override: Безопасность выше гибкости',
    latency_diff: '98%', engine_latency_ms: 12, ai_latency_ms: 1450
  },
  {
    id: 'CASE-002', scenario: 'Запрос на кредитный лимит (Серый сегмент)',
    input_data: 'Доход: Подтвержден | Кредитная история: Отсутствует',
    engine_decision: 'MANUAL REVIEW', engine_reason: 'Недостаточно данных для авто-прав',
    ai_decision: 'APPROVE', ai_reason: 'Анализ соцсетей и транзакций дает скоринг 780+',
    hybrid_result: 'APPROVE (LOW LIMIT)', conflict: false, resolution: 'AI Enrichment: ИИ расширил контекст для принятия решения',
    latency_diff: '95%', engine_latency_ms: 8, ai_latency_ms: 1200
  },
  {
    id: 'CASE-003', scenario: 'Аварийная остановка конвейера',
    input_data: 'Датчик T-800: Перегрев | Вибрация: Норма',
    engine_decision: 'SHUTDOWN', engine_reason: 'Превышение порога температуры (120°C)',
    ai_decision: 'IGNORE', ai_reason: 'Вероятный сбой датчика (корреляция с влажностью)',
    hybrid_result: 'SHUTDOWN', conflict: true, resolution: 'Safety First: Игнорирование гипотез ИИ при риске жизни',
    latency_diff: '99%', engine_latency_ms: 5, ai_latency_ms: 1800
  },
  {
    id: 'CASE-004', scenario: 'Динамическое ценообразование (B2B)',
    input_data: 'Клиент: VIP | Склад: Остаток 2 ед. | Конкурент: -10%',
    engine_decision: 'NO DISCOUNT', engine_reason: 'Спецификация: Дефицит товара',
    ai_decision: 'DISCOUNT 15%', ai_reason: 'Удержание клиента важнее текущей маржи',
    hybrid_result: 'DISCOUNT 5%', conflict: true, resolution: 'Balanced Trade-off: Компромисс между маржей и лояльностью',
    latency_diff: '92%', engine_latency_ms: 10, ai_latency_ms: 950
  },
  {
    id: 'CASE-005', scenario: 'Доступ в закрытый периметр',
    input_data: 'ID Card: Valid | FaceID: Correlation 60%',
    engine_decision: 'APPROVE', engine_reason: 'Карта активна, ПИН введен верно',
    ai_decision: 'REJECT', ai_reason: 'Лицо не соответствует владельцу карты',
    hybrid_result: 'REJECT + ALARM', conflict: true, resolution: 'AI Guard: ИИ предотвратил использование украденной карты',
    latency_diff: '97%', engine_latency_ms: 15, ai_latency_ms: 1600
  }
];