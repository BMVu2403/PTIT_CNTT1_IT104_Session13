type PropsType = {
  fullName: string;
};

function Children_Comp(props: PropsType) {
  return (
    <div>
      <h3>Họ và tên bên component con: {props.fullName}</h3>
    </div>
  );
}

export default Children_Comp;
