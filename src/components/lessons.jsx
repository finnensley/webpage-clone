import React, { useState } from "react";
import { motion } from "framer-motion";

/* props {course, description}*/

export const Lessons = ({ lessons }) => {
  const [showLessons, setShowLessons] = useState(false);

  return (
    <div className="bg-[url('src/assets/pexels-cottonbro-5650791.jpg')] bg-cover flex border rounded-[40px] -mt-100 m-10 p-[100px] text-stone-400 bg-stone-500">
      <button
        className="cursor-pointer text-shadow-md text-2xl mb-10 font-bold"
        onClick={() => setShowLessons(!showLessons)}// !showLessons = true; clicking button shows the lessons
      >
        LESSONS
      </button>
      {showLessons && ( // specific to React, using && means if showLessons is true (button is clicked) then render what is in ()
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
        >
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="mb-2 ml-80 text-shadow-md bg-[#78716cc6]  backdrop-contrast-50 rounded-lg font-bold pr-[3px] pl-[3px]"
            >
              <p>
                {lesson.course}: {lesson.description}
              </p>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
};
