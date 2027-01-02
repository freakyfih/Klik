import { type NotificationItem } from "@/shared/types";

type NotificationCardProps = NotificationItem & {
  disabled: boolean;
  onClickAccept: (id: string) => void;
  onClickReject: (id: string) => void;
};

type NotificationPopupProps = NotificationItem & {
  show: boolean;
  customize?: boolean;
  onClickAccept: () => void;
  onClickClose: () => void;
  onClickDiscussion: () => void;
  onClickReject: (id: string) => void;
};

export function NotificationCard({
  id,
  title,
  important = false,
  disabled = false,
  onClickAccept,
  onClickReject,
}: NotificationCardProps) {
  return (<><fieldset role="group">
      <blockquote>{important && <mark>Penting:</mark>} {title}</blockquote>
    <button disabled={disabled} onClick={() => onClickAccept(id)}>Lakukan</button>
      <button disabled={disabled} className="primary" onClick={() => onClickReject(id)}>Tolak</button>
  </fieldset></>
  )
}

export function NotificationPopup({ id, title, description, walkthrough_required, show, onClickAccept, onClickClose, onClickReject, onClickDiscussion }: NotificationPopupProps) {
  if (!show) return (<></>);
  return (<dialog open><article>
    <header>{title}</header>
    {description}
    {walkthrough_required && <p><i>Kamu butuh menjawab beberapa pertanyaan. Klik lanjut untuk melanjutkan.</i></p>}
    <footer>
      <button style={{ float: "left" }} onClick={onClickClose}>Tutup</button>
      <button className="primary" onClick={onClickDiscussion}>Diskusikan</button>
      <button onClick={onClickAccept}>{walkthrough_required ? "Lanjut" : "Lakukan"}</button>
      <button onClick={() => onClickReject(id)}>Tolak</button>
    </footer>
  </article></dialog>)
}
