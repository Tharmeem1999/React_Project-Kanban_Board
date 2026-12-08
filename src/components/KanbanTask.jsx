import { useState } from 'react';
import KanbanTaskEditor from './KanbanTaskEditor';
import KanbanTaskViewer from './KanbanTaskViewer';

const KanbanTask = ({ task, index }) => {
    // track whether the task is being edited
    const [isEditing, setIsEditing] = useState(false);

    // wrap task in a draggable element - to be implemented later
    return (
        <div className='group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg p-2 shadow-sm hover:shadow-md transition-all duration-200'>
            {/* inner container to render task editor or task viewer */}
            <div>
                {/* if task is in edit mode, show the editor */}
                {isEditing ? (
                    <KanbanTaskEditor
                        taskId={task.id}
                    />
                ) : (
                    // otherwise, show the viewer component
                    <KanbanTaskViewer
                        content={task.content}
                        createdAt={task.createdAt}
                    />
                )}
            </div>
        </div>
    );
};

export default KanbanTask;