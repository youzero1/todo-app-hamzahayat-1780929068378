import { CheckCircle2 } from 'lucide-react';
import AddTodoForm from '@/components/AddTodoForm';
import TodoList from '@/components/TodoList';
import FilterBar from '@/components/FilterBar';
import { useTodos } from '@/hooks/useTodos';

export default function HomePage() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    removeTodo,
    updateTodo,
    clearCompleted,
    stats,
  } = useTodos();

  return (
    <div className="min-h-screen px-4 py-10 sm:py-16">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="p-2 bg-brand-600 rounded-xl shadow-lg shadow-brand-500/30">
              <CheckCircle2 className="text-white" size={24} />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-brand-700 to-purple-600 bg-clip-text text-transparent">
              My Todos
            </h1>
          </div>
          <p className="text-gray-500">Stay organized, get things done.</p>
        </header>

        <main className="bg-white/60 backdrop-blur-md rounded-2xl shadow-xl shadow-indigo-500/5 border border-white/60 p-6 sm:p-8">
          <AddTodoForm onAdd={addTodo} />

          <div className="mt-6">
            <TodoList
              todos={todos}
              onToggle={toggleTodo}
              onRemove={removeTodo}
              onUpdate={updateTodo}
            />
          </div>

          {stats.total > 0 && (
            <div className="mt-6">
              <FilterBar
                filter={filter}
                onChange={setFilter}
                activeCount={stats.active}
                completedCount={stats.completed}
                onClearCompleted={clearCompleted}
              />
            </div>
          )}
        </main>

        <footer className="mt-6 text-center text-xs text-gray-400">
          Double-click an item to edit. Your todos are saved locally.
        </footer>
      </div>
    </div>
  );
}
