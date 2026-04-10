import classnames from 'classnames';
import style from './welcome-message.module.css';

export function WelcomeMessage({ className }: { className?: string }) {
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.greeting}>Good morning &nbsp;👋</div>
      <div className={style.name}>Rahul Mehta</div>
      <div className={style.meta}>{today} &bull; Software Engineer &bull; Engineering</div>
    </div>
  );
}
