import { useState } from 'react';
// import the drag-and-drop context provider
import { DragDropContext } from '@hello-pangea/dnd';
import KanbanColumn from './kanbanColumn';
import { Plus } from 'lucide-react';
import Button from './ui/Button';

const KanbanBoard = () => {
    const defaultColumns = [
        {
            id: "todo",
            title: "To Do",
            tasks: [
                {
                    id: "task-1",
                    content: "Design new landing page",
                    createdAt: new Date("2025-07-25T00:00:00"),
                },
                {
                    id: "task-2",
                    content: "Set up database schema",
                    createdAt: new Date("2025-07-25T00:00:00"),
                },
            ],
        },
        {
            id: "in-progress",
            title: "In Progress",
            tasks: [
                {
                    id: "task-3",
                    content: "Implement user authentication",
                    createdAt: new Date("2025-07-25T00:00:00"),
                },
            ],
        },
        {
            id: "done",
            title: "Done",
            tasks: [
                {
                    id: "task-4",
                    content: "Create project structure",
                    createdAt: new Date("2025-07-25T00:00:00"),
                },
            ],
        },
    ];

    const [columns, setColumns] = useState(defaultColumns);

    // Add a new column with a default title and empty task list
    const addColumn = () => {
        setColumns([
            ...columns,
            { id: `column-${Date.now()}`, title: "New Column", tasks: [] },
        ]);
    };

    // Delete an entire column
    const deleteColumn = (columnId) => {
        setColumns(columns.filter((col) => col.id !== columnId));
    };

    // Update the title of a specific column
    const updateColumnTitle = (columnId, newTitle) => {
        setColumns(
            columns.map((col) =>
                col.id === columnId ? { ...col, title: newTitle } : col
            )
        );
    };

    // Add a new task to a specific column
    const addTask = (columnId) => {
        const newTask = {
            id: `task-${Date.now()}`,
            content: "New Task",
            createdAt: new Date(),
        };
        setColumns(
            columns.map((col) =>
                col.id === columnId ? { ...col, tasks: [...col.tasks, newTask] } : col
            )
        );
    };

    // Update the content of a specific task
    const updateTask = (taskId, newContent) => {
        setColumns(
            columns.map((col) => ({
                ...col,
                tasks: col.tasks.map((task) =>
                    task.id === taskId ? { ...task, content: newContent } : task
                ),
            }))
        );
    };

    // Delete a task by ID
    const deleteTask = (taskId) => {
        setColumns(
            columns.map((col) => ({
                ...col,
                tasks: col.tasks.filter((task) => task.id !== taskId),
            }))
        );
    };

    // Handle logic when a task is dragged and dropped
    const handleDragEnd = (result) => { }

    return (
        // Full-screen flex container with light/dark theme support
        <div className="w-full min-h-screen flex items-center bg-gray-100 dark:bg-gray-900 transition-colors">
            {/* Wrap everything in DragDropContext to enable drag-and-drop */}
            <DragDropContext onDragEnd={handleDragEnd}>
                {/* horizontal scrollable container for columns*/}
                <div className='flex gap-6 overflow-x-auto pb-6 px-6 w-full'>
                    {/* render each column dynamically */}
                    {columns.map((column) => (
                        <KanbanColumn
                            key={column.id}
                            column={column}
                            onDeleteColumn={deleteColumn}
                            onAddTask={addTask}
                            onUpdateTitle={updateColumnTitle}
                            onUpdateTask={updateTask}
                            onDeleteTask={deleteTask}
                        />
                    ))}

                    {/* add column button at the end of the board */}
                    <div className='shrink-0'>
                        <Button
                            onClick={addColumn}
                            className="h-12 px-6 rounded-md bg-white/50 dark:bg-gray-700 dark:text-white hover:bg-white/80 dark:hover:bg-gray-600 border-dashed border-2 border-gray-300 dark:border-gray-500 hover:border-gray-400 transition-all duration-200"
                        >
                            <Plus className='w-5 h-5 mr-2' />
                            Add Column
                        </Button>
                    </div>
                </div>
            </DragDropContext>
        </div>
    );
};

export default KanbanBoard;