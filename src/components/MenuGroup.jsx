const showPhotoOrPlaceholder= ( item, md ) => {
  const isPhotoAvailable = item.pic && item.pic?.trim() && !item.pic.startsWith(".")
  const path = md ? 'MDFC_menu' : 'vivi_menu'
  return (
    <div className={isPhotoAvailable ? "menu-item-photo-container" : ""}>
      {
        isPhotoAvailable ? 
        <span className="menu-item-photo">
          <img src={`./assets/${path}/${item.pic}`} alt="Product photo" loading="lazy"/>
        </span>
        :
        <span
          className="menu-item-photo-placeholder"
          role="img"
          aria-label={`${item?.name} — photo coming soon`}
        >
          <span className="cam" aria-hidden="true">📷</span>
          <span>Photo Soon</span>
        </span>
       }
    </div>
  );
}

export default function MenuGroup({ group, md }) {
  return (
    <div className={`menu-group${md ? ' md' : ''}`}>
      <div className="menu-group-head">
        <h4>{group.group}</h4>
        <span>{group.tag}</span>
      </div>
      {group.note && <p className="menu-group-note">{group.note}</p>}
      <ul className="menu-items">
        {group.items.map((item) => (
          <li className="menu-item" key={item.name}>
            {showPhotoOrPlaceholder(item, md)}
            <div className="menu-item-content">
              <div className="menu-item-top">
                <h5>{item.name}</h5>
                {item.pills?.map((pill) => (
                  <span className={`menu-pill${md ? ' yellow' : ' pink'}`} key={pill}>
                    {pill}
                  </span>
                ))}
              </div>
              {item.desc && <p>{item.desc}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}