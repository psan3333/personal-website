import { m0Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m0";
import { m1Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m1";
import { m2Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m2";
import { m3Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m3";
import { m4Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m4";
import { m5Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m5";
import { m6Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m6";
import { m7Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m7";
import { m8Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m8";
import { m9Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m9";
import { m10Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m10";
import { m11Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m11";
import { m12Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m12";
import { m13Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m13";
import { m14Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m14";
import { m15Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m15";
import { m16Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m16";
import { m17Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m17";
import { m18Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m18";
import { m19Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m19";
import { m20Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m20";
import { m21Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m21";
import { m22Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m22";
import { m23Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m23";
import { m24Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m24";
import { m25Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m25";
import { m26Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m26";
import { m27Module } from "@/content/en/tracks/math/courses/math-for-deep-learning-in-depth/lessons/m27";

export type LessonOrderEntry = {
    id: string;
    slug: string;
    title: string;
    moduleId: string;
};

const MODULES = [
    m0Module,
    m1Module,
    m2Module,
    m3Module,
    m4Module,
    m5Module,
    m6Module,
    m7Module,
    m8Module,
    m9Module,
    m10Module,
    m11Module,
    m12Module,
    m13Module,
    m14Module,
    m15Module,
    m16Module,
    m17Module,
    m18Module,
    m19Module,
    m20Module,
    m21Module,
    m22Module,
    m23Module,
    m24Module,
    m25Module,
    m26Module,
    m27Module,
];

export const LESSON_ORDER: LessonOrderEntry[] = MODULES.flatMap((module) =>
    module.lessons.map((lesson) => ({
        id: lesson.id,
        slug: lesson.slug,
        title: lesson.title,
        moduleId: module.id,
    })),
);
