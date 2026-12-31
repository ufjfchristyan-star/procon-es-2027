import { CONSUMIDOR_LESSONS, type TopicLesson } from './lessons/consumidor';
import { PUBLICO_LESSONS } from './lessons/publico';
import { PRIVADO_LESSONS } from './lessons/privado';
import { COMUNS_LESSONS } from './lessons/comuns';

export type { TopicLesson };

export const TOPIC_LESSONS: Record<string, TopicLesson> = {
  ...CONSUMIDOR_LESSONS,
  ...PUBLICO_LESSONS,
  ...PRIVADO_LESSONS,
  ...COMUNS_LESSONS,
};
