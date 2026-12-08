import Button from './ui/Button';

const KanbanTaskViewer = ({ content, createdAt, onEdit }) => {
    return (
        <>
            {/* display the task content */}
            {/* clicking enables edit mode - implemened later */}
            <div
                onClick={onEdit}
                className='text-sm text-gray-800 dark:text-gray-100 leading-relaxed hover:text-gray-900 dark:hover:text-white cursor-text h-17.5 overflow-y-auto pr-1'
            >
                {content}
            </div>

            {/* delete button, shown on hover via group-hover on parent */}
            {/* display the created date of the task in a small, muted font */}
            <div className='mt-3 text-xs text-gray-400 dark:text-gray-500'>
                Created {new Date(createdAt).toLocaleDateString()}
            </div>
        </>
    );
};

export default KanbanTaskViewer;