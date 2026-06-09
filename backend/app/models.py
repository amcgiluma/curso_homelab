from pydantic import BaseModel, Field


class ChecklistItem(BaseModel):
    id: str
    label: str


class LessonMeta(BaseModel):
    slug: str
    title: str
    order: int
    summary: str = ""
    moduleSlug: str
    checklist: list[ChecklistItem] = Field(default_factory=list)


class ModuleMeta(BaseModel):
    slug: str
    title: str
    order: int
    summary: str = ""
    lessons: list[LessonMeta]


class Lesson(LessonMeta):
    content: str
